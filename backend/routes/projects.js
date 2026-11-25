const express = require('express');
const db = require('../db');
const router = express.Router();

// Ensure settings column exists in projects table
db.query('ALTER TABLE projects ADD COLUMN settings TEXT', (err) => {
  if (err && err.code !== 'ER_DUP_FIELDNAME') {
    // Ignored if column already exists
  }
});

// ------------------------
// PROJECT MANAGEMENT ROUTES
// ------------------------

// CREATE PROJECT
router.post('/', (req, res) => {
  const { userId, project_name, description, template_id } = req.body;
  if (!userId || !project_name) return res.status(400).json({ error: 'Missing fields' });

  db.query(
    'INSERT INTO projects (userId, project_name, description, template_id) VALUES (?, ?, ?, ?)',
    [userId, project_name, description, template_id || 'coin_collector'],
    (err, result) => {
      if (err) return res.status(500).json({ error: 'Error creating project' });
      const projectId = result.insertId;

      // Seed the default scene "Scene 1" in the database immediately
      db.query(
        'INSERT INTO scenes (projectId, name, is_default) VALUES (?, ?, ?)',
        [projectId, 'Scene 1', true],
        (err2) => {
          if (err2) {
            console.error("Error seeding default scene:", err2);
          }
          res.json({ message: 'Project created successfully', projectId });
        }
      );
    }
  );
});

// GET SINGLE PROJECT
router.get('/project/:id', (req, res) => {
  const id = req.params.id;

  db.query('SELECT * FROM projects WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: 'Error fetching project' });
    if (results.length === 0) return res.status(404).json({ error: 'Project not found' });

    res.json(results[0]);
  });
});

// GET PROJECTS BY USER
router.get('/:userId', (req, res) => {
  const userId = req.params.userId;

  db.query(
    `SELECT p.*, COUNT(s.id) as scene_count 
     FROM projects p 
     LEFT JOIN scenes s ON p.id = s.projectId 
     WHERE p.userId = ? 
     GROUP BY p.id 
     ORDER BY p.created_at DESC`,
    [userId],
    (err, results) => {
      if (err) {
        console.error("Error fetching projects:", err);
        return res.status(500).json({ error: 'Error fetching projects' });
      }
      res.json(results);
    }
  );
});

// DELETE PROJECT
router.delete('/:id', (req, res) => {
  const id = req.params.id;

  db.query('DELETE FROM projects WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: 'Error deleting project' });
    res.json({ message: 'Project deleted successfully' });
  });
});

// ------------------------
// BULK SAVE COMPONENTS
// ------------------------
router.post('/:id/components/save', (req, res) => {
  const projectId = req.params.id;
  const components = req.body; // expecting an array of items

  if (!Array.isArray(components)) return res.status(400).json({ message: 'Invalid data' });

  // Delete existing components for this project
  const deleteSql = 'DELETE FROM project_components WHERE projectId = ?';
  db.query(deleteSql, [projectId], (err) => {
    if (err) return res.status(500).json({ message: 'Error clearing existing components' });

    if (components.length === 0) return res.json({ message: 'No components to save' });

    // Insert all components
    const insertSql = `INSERT INTO project_components
      (projectId, type, x, y, width, height, content)
      VALUES ?`;

    const values = components.map(c => [
      projectId,
      c.type,
      c.x || 0,
      c.y || 0,
      c.width || 100,
      c.height || 50,
      c.content || null
    ]);

    db.query(insertSql, [values], (err2) => {
      if (err2) return res.status(500).json({ message: 'Error saving components' });
      res.json({ message: 'Components saved successfully' });
    });
  });
});

// ------------------------
// CANVAS COMPONENTS ROUTES
// ------------------------

// GET all components of a project
router.get('/:id/components', (req, res) => {
  const projectId = req.params.id;
  const sql = 'SELECT * FROM project_components WHERE projectId = ?';
  db.query(sql, [projectId], (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    res.json(results);
  });
});

// ADD new component
router.post('/:id/components', (req, res) => {
  const projectId = req.params.id;
  const { type, x, y, width, height, content } = req.body;

  const sql = `INSERT INTO project_components 
    (projectId, type, x, y, width, height, content) VALUES (?, ?, ?, ?, ?, ?, ?)`;

  db.query(sql, [projectId, type, x || 0, y || 0, width || 100, height || 50, content || null], (err, result) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    res.json({ id: result.insertId, projectId, type, x, y, width, height, content });
  });
});

// UPDATE existing component
router.put('/components/:id', (req, res) => {
  const componentId = req.params.id;
  const { x, y, width, height, content } = req.body;

  const sql = `UPDATE project_components SET x = ?, y = ?, width = ?, height = ?, content = ? WHERE id = ?`;
  db.query(sql, [x, y, width, height, content || null, componentId], (err) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    res.json({ message: 'Component updated' });
  });
});

// DELETE a component
router.delete('/components/:id', (req, res) => {
  const componentId = req.params.id;
  const sql = 'DELETE FROM project_components WHERE id = ?';
  db.query(sql, [componentId], (err) => {
    if (err) return res.status(500).json({ message: 'Server error' });
    res.json({ message: 'Component deleted' });
  });
});


// UPDATE PROJECT DETAILS (Settings)
router.put('/:id', (req, res) => {
  const projectId = req.params.id;
  const { project_name, description, thumbnail, settings } = req.body;

  if (!project_name) {
    return res.status(400).json({ error: 'Project name is required' });
  }

  const settingsStr = settings ? (typeof settings === 'object' ? JSON.stringify(settings) : settings) : null;

  // We include thumbnail and settings in the update query
  const sql = `
    UPDATE projects 
    SET project_name = ?, description = ?, thumbnail = ?, settings = ? 
    WHERE id = ?
  `;

  db.query(
    sql, 
    [project_name, description || null, thumbnail || null, settingsStr, projectId], 
    (err, result) => {
      if (err) {
        if (err.code === 'ER_BAD_FIELD_ERROR') {
          // Fallback if settings column does not exist yet in legacy schema
          return db.query(
            'UPDATE projects SET project_name = ?, description = ?, thumbnail = ? WHERE id = ?',
            [project_name, description || null, thumbnail || null, projectId],
            (err2) => {
              if (err2) return res.status(500).json({ error: 'Error updating project details' });
              return res.json({ message: 'Project updated successfully' });
            }
          );
        }
        console.error("Database Error:", err);
        return res.status(500).json({ error: 'Error updating project details' });
      }
      
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Project not found' });
      }

      res.json({ message: 'Project updated successfully' });
    }
  );
});

module.exports = router;