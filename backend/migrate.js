const db = require('./db');

async function migrate() {
    try {
        console.log('Starting migration...');

        // 1. Ensure scenes table exists
        await new Promise((resolve, reject) => {
            const sql = `CREATE TABLE IF NOT EXISTS scenes (
                id INT AUTO_INCREMENT PRIMARY KEY,
                projectId INT NOT NULL,
                name VARCHAR(255) NOT NULL,
                is_default BOOLEAN DEFAULT FALSE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (projectId) REFERENCES projects(id) ON DELETE CASCADE
            )`;
            db.query(sql, (err) => err ? reject(err) : resolve());
        });
        console.log('✅ Scenes table ensured.');

        // 1b. Ensure assets table exists
        await new Promise((resolve, reject) => {
            const sql = `CREATE TABLE IF NOT EXISTS assets (
                id INT AUTO_INCREMENT PRIMARY KEY,
                userId INT NOT NULL,
                name VARCHAR(255) NOT NULL,
                type VARCHAR(50) NOT NULL,
                category VARCHAR(100) DEFAULT 'other',
                url VARCHAR(255) NOT NULL,
                size VARCHAR(50) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
            )`;
            db.query(sql, (err) => err ? reject(err) : resolve());
        });
        console.log('✅ Assets table ensured.');

        // 2. Add sceneId to project_components if not exists
        await new Promise((resolve) => {
            db.query('ALTER TABLE project_components ADD COLUMN sceneId INT', (err) => {
                if (err && err.code !== 'ER_DUP_FIELDNAME') {
                    console.log('Warning on altering table project_components:', err.message);
                }
                resolve();
            });
        });
        
        // 2b. Add template_id to projects if not exists
        await new Promise((resolve) => {
            db.query('ALTER TABLE projects ADD COLUMN template_id VARCHAR(50) DEFAULT "coin_collector"', (err) => {
                if (err && err.code !== 'ER_DUP_FIELDNAME') {
                    console.log('Warning on altering table projects:', err.message);
                }
                resolve();
            });
        });

        // 2c. Add total_coins to users if not exists
        await new Promise((resolve) => {
            db.query('ALTER TABLE users ADD COLUMN total_coins INT DEFAULT 0', (err) => {
                if (err && err.code !== 'ER_DUP_FIELDNAME') {
                    console.log('Warning on altering table users:', err.message);
                }
                resolve();
            });
        });

        // 2d. Add category to assets if not exists
        await new Promise((resolve) => {
            db.query("ALTER TABLE assets ADD COLUMN category VARCHAR(100) DEFAULT 'other'", (err) => {
                if (err && err.code !== 'ER_DUP_FIELDNAME') {
                    console.log('Warning on altering table assets:', err.message);
                }
                resolve();
            });
        });

        // 2e. Add settings to projects if not exists
        await new Promise((resolve) => {
            db.query('ALTER TABLE projects ADD COLUMN settings TEXT', (err) => {
                if (err && err.code !== 'ER_DUP_FIELDNAME') {
                    console.log('Warning on altering table projects settings:', err.message);
                }
                resolve();
            });
        });
        
        // 3. Add foreign key (ignore if exists)
        await new Promise((resolve) => {
            db.query('ALTER TABLE project_components ADD CONSTRAINT fk_scene FOREIGN KEY (sceneId) REFERENCES scenes(id) ON DELETE CASCADE', (err) => {
                if (err && err.code !== 'ER_DUP_KEY' && err.code !== 'ER_CANT_CREATE_TABLE') {
                    console.log('Warning on foreign key:', err.message);
                }
                resolve();
            });
        });
        console.log('✅ Schema updated.');

        // 4. Fetch all projects to create a default scene
        const projects = await new Promise((resolve, reject) => {
            db.query('SELECT id FROM projects', (err, results) => {
                if (err) reject(err); else resolve(results);
            });
        });

        for (const proj of projects) {
            // Check if project already has a scene
            const scenes = await new Promise((resolve, reject) => {
                db.query('SELECT id FROM scenes WHERE projectId = ?', [proj.id], (err, results) => {
                    if (err) reject(err); else resolve(results);
                });
            });

            if (scenes.length === 0) {
                // Create 'Main Scene'
                const insertResult = await new Promise((resolve, reject) => {
                    db.query('INSERT INTO scenes (projectId, name, is_default) VALUES (?, ?, ?)', [proj.id, 'Main Scene', true], (err, result) => {
                        if (err) reject(err); else resolve(result);
                    });
                });
                
                const newSceneId = insertResult.insertId;

                // Update unassigned components for this project to point to the new Main Scene
                await new Promise((resolve, reject) => {
                    db.query('UPDATE project_components SET sceneId = ? WHERE projectId = ? AND sceneId IS NULL', [newSceneId, proj.id], (err) => {
                        if (err) reject(err); else resolve();
                    });
                });
                console.log(`✅ Migrated project ${proj.id}: Created "Main Scene" and linked components.`);
            }
        }

        console.log('Migration completed successfully!');
        process.exit(0);

    } catch (err) {
        console.error('Migration failed:', err);
        process.exit(1);
    }
}

migrate();
