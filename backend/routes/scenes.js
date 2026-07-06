const express = require('express');
const db = require('../db');
const router = express.Router();

// ------------------------
// SCENE MANAGEMENT ROUTES
// ------------------------

// GET ALL SCENES FOR A PROJECT
router.get('/project/:projectId', (req, res) => {
    const projectId = req.params.projectId;
  
    db.query('SELECT * FROM scenes WHERE projectId = ? ORDER BY created_at ASC', [projectId], (err, results) => {
      if (err) return res.status(500).json({ error: 'Error fetching scenes' });
      res.json(results);
    });
});

// CREATE NEW SCENE
router.post('/project/:projectId', (req, res) => {
    const projectId = req.params.projectId;
    const { name } = req.body;
  
    if (!name) return res.status(400).json({ error: 'Scene name is required' });
  
    db.query(
      'INSERT INTO scenes (projectId, name, is_default) VALUES (?, ?, ?)',
      [projectId, name, false],
      (err, result) => {
        if (err) return res.status(500).json({ error: 'Error creating scene' });
        res.json({ message: 'Scene created successfully', id: result.insertId, name, is_default: 0, projectId: parseInt(projectId) });
      }
    );
});

// DELETE A SCENE
router.delete('/:sceneId', (req, res) => {
    const sceneId = req.params.sceneId;

    // Check if it's the last scene or default
    db.query('SELECT projectId FROM scenes WHERE id = ?', [sceneId], (err, results) => {
        if (err || results.length === 0) return res.status(404).json({ error: 'Scene not found' });
        const projectId = results[0].projectId;

        db.query('SELECT COUNT(*) as count FROM scenes WHERE projectId = ?', [projectId], (err2, countRes) => {
            if (err2) return res.status(500).json({ error: 'Database error' });
            if (countRes[0].count <= 1) return res.status(400).json({ error: 'Cannot delete the last scene in a project' });

            db.query('DELETE FROM scenes WHERE id = ?', [sceneId], (err3) => {
                if (err3) return res.status(500).json({ error: 'Error deleting scene' });
                res.json({ message: 'Scene deleted successfully' });
            });
        });
    });
});

// ------------------------
// SCENE COMPONENTS ROUTES
// ------------------------

// GET COMPONENTS FOR A SCENE
router.get('/:sceneId/components', (req, res) => {
    const sceneId = req.params.sceneId;
    const sql = 'SELECT * FROM project_components WHERE sceneId = ?';
    db.query(sql, [sceneId], (err, results) => {
      if (err) return res.status(500).json({ message: 'Server error' });
      res.json(results);
    });
});

// BULK SAVE COMPONENTS FOR A SCENE
router.post('/:sceneId/components/save', (req, res) => {
    const sceneId = req.params.sceneId;
    const components = req.body; 
  
    if (!Array.isArray(components)) return res.status(400).json({ message: 'Invalid data' });
  
    db.query('SELECT projectId FROM scenes WHERE id = ?', [sceneId], (err, results) => {
        if (err || results.length === 0) return res.status(404).json({ message: 'Scene not found' });
        const projectId = results[0].projectId;

        // Delete existing components for THIS scene only
        const deleteSql = 'DELETE FROM project_components WHERE sceneId = ?';
        db.query(deleteSql, [sceneId], (err2) => {
            if (err2) return res.status(500).json({ message: 'Error clearing existing components' });
        
            if (components.length === 0) return res.json({ message: 'No components to save' });
        
            const insertSql = `INSERT INTO project_components
              (projectId, sceneId, type, x, y, width, height, content)
              VALUES ?`;
        
            const values = components.map(c => [
              projectId,
              sceneId,
              c.type,
              c.x || 0,
              c.y || 0,
              c.width || 100,
              c.height || 50,
              c.content || null
            ]);
        
            db.query(insertSql, [values], (err3) => {
              if (err3) return res.status(500).json({ message: 'Error saving components' });
              res.json({ message: 'Components saved successfully' });
            });
        });
    });
});

module.exports = router;
