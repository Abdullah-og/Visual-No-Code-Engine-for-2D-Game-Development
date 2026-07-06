const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../db');

// Setup multer storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../public/uploads'));
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Format size helper
const formatSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// POST /assets/upload
router.post('/upload', upload.single('assetFile'), async (req, res) => {
    try {
        const userId = req.body.userId;
        if (!userId) {
            return res.status(400).json({ message: 'userId is required' });
        }

        const file = req.file;
        if (!file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        // Determine type based on mimetype
        let type = 'unknown';
        if (file.mimetype.startsWith('image/')) type = 'image';
        else if (file.mimetype.startsWith('audio/')) type = 'audio';
        
        const url = `http://localhost:4000/uploads/${file.filename}`;
        const size = formatSize(file.size);
        const name = req.body.name || file.originalname;
        const category = req.body.category || 'other';

        const [result] = await db.promise().execute(
            'INSERT INTO assets (userId, name, type, category, url, size) VALUES (?, ?, ?, ?, ?, ?)',
            [userId, name, type, category, url, size]
        );

        // Reward the user for uploading an asset (+50 Coins)
        await db.promise().execute(
            'UPDATE users SET total_coins = total_coins + 50 WHERE id = ?',
            [userId]
        );

        res.status(201).json({
            id: result.insertId,
            userId,
            name,
            type,
            category,
            url,
            size,
            reward: 50
        });
    } catch (error) {
        console.error('Error uploading asset:', error);
        res.status(500).json({ message: 'Server error during upload', error: error.message, stack: error.stack });
    }
});

// GET /assets/user/:userId
router.get('/user/:userId', async (req, res) => {
    try {
        const [rows] = await db.promise().execute('SELECT * FROM assets WHERE userId = ? ORDER BY created_at DESC', [req.params.userId]);
        res.json(rows);
    } catch (err) {
        console.error('Error fetching assets:', err);
        res.status(500).json({ message: 'Server error fetching assets' });
    }
});

// POST /assets/purchase
router.post('/purchase', async (req, res) => {
    try {
        const { userId, name, type, category, url, size } = req.body;
        if (!userId || !name || !type || !url || !size) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const [result] = await db.promise().execute(
            'INSERT INTO assets (userId, name, type, category, url, size) VALUES (?, ?, ?, ?, ?, ?)',
            [userId, name, type, category || 'other', url, size]
        );

        res.status(201).json({
            id: result.insertId,
            userId,
            name,
            type,
            category: category || 'other',
            url,
            size
        });
    } catch (err) {
        console.error('Error purchasing asset:', err);
        res.status(500).json({ message: 'Server error purchasing asset' });
    }
});

// DELETE /assets/:id
router.delete('/:id', async (req, res) => {
    try {
        const assetId = req.params.id;
        
        // Find asset to get filename
        const [rows] = await db.promise().execute('SELECT url FROM assets WHERE id = ?', [assetId]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Asset not found' });
        }

        const assetUrl = rows[0].url;
        const filename = assetUrl.split('/').pop();
        const filepath = path.join(__dirname, '../public/uploads', filename);

        // Remove from filesystem if exists
        if (fs.existsSync(filepath)) {
            fs.unlinkSync(filepath);
        }

        // Remove from db
        await db.promise().execute('DELETE FROM assets WHERE id = ?', [assetId]);

        res.json({ message: 'Asset deleted successfully' });
    } catch (err) {
        console.error('Error deleting asset:', err);
        res.status(500).json({ message: 'Server error deleting asset' });
    }
});

module.exports = router;
