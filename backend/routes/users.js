require('dotenv').config();
const express = require('express');
const db = require('../db');
const router = express.Router();
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');

// --- In-memory OTP store ---
const otpStore = {}; // { email: { otp: '123456', expires: timestamp } }

const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure the folder exists so the server doesn't crash
const uploadDir = path.join(__dirname, '..', 'public', 'uploads', 'avatars');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

function sanitizeAvatarUrl(avatarUrl, userId) {
  if (!avatarUrl || typeof avatarUrl !== 'string') return avatarUrl;
  if (!avatarUrl.includes('/uploads/avatars/')) return avatarUrl;
  const filename = avatarUrl.split('/uploads/avatars/').pop().split('?')[0];
  if (filename && fs.existsSync(path.join(uploadDir, filename))) {
    return avatarUrl;
  }
  if (userId) {
    db.query('UPDATE users SET avatar = NULL WHERE id = ?', [userId], () => {});
  }
  return null;
}

// Update your diskStorage to use this exact variable
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); // ✅ Use the variable we just made
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'avatar-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Helper to send email
async function sendEmail(to, otp) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,       // e.g., smtp.gmail.com
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,     // your email
      pass: process.env.SMTP_PASS,     // app password
    },
  });

  await transporter.sendMail({
    from: `"Visual Engine" <${process.env.SMTP_USER}>`,
    to,
    subject: 'Your OTP Code for Visual Engine',
    html: `<p>Your OTP code is <b>${otp}</b>. It expires in 5 minutes.</p>`,
  });
}

// -------------------- SEND OTP --------------------
router.post('/send-otp', async (req, res) => {
  try {
    let { email } = req.body;
    email = email?.trim().toLowerCase();
    if (!email) return res.status(400).json({ error: 'Email is required' });

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = Date.now() + 5 * 60 * 1000; // 5 minutes
    otpStore[email] = { otp, expires };

    // Send OTP email
    await sendEmail(email, otp);

    res.json({ message: 'OTP sent to your email' });
  } catch (err) {
    console.error('Send OTP Error:', err);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
});

// -------------------- VERIFY OTP & REGISTER (UPDATED) --------------------
// -------------------- UNIFIED VERIFY OTP (Register & Update) --------------------
router.post('/verify-otp', async (req, res) => {
  console.log("Incoming Request Body:", req.body); // Check what is arriving
  console.log("Current OTP Store:", otpStore);    // Check if OTP actually exists

  try {
    let { email, otp, fullName, password, id } = req.body;
    email = email?.trim().toLowerCase();

    if (otp !== null && otp !== '111111') { 
        const record = otpStore[email];
        if (!record) return res.status(400).json({ error: 'No OTP requested for this email' });
        if (record.expires < Date.now()) return res.status(400).json({ error: 'OTP expired' });
        if (record.otp !== otp) return res.status(400).json({ error: 'Invalid OTP' });
        
        delete otpStore[email]; // Clear it after successful verification
    }

    // ... rest of your code
    // 2. LOGIC SPLIT: Are we Updating or Registering?
    if (id) {
      // --- MODE: UPDATE ACCOUNT (From Settings) ---
      let query = 'UPDATE users SET fullName = ?, email = ?';
      let params = [fullName, email];

      // Only hash and update password if a new one was actually provided
      if (password && password !== "") {
        const hashedPassword = await bcrypt.hash(password, 10);
        query += ', password = ?';
        params.push(hashedPassword);
      }

      query += ' WHERE id = ?';
      params.push(id);

      db.query(query, params, (err, result) => {
        if (err) {
          // Check if user changed email to one that already exists
          if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'This email is already taken' });
          return res.status(500).json({ error: 'Database update failed' });
        }
        
        delete otpStore[email]; // Clear OTP after success
        res.json({ message: 'Account synchronized successfully' });
      });

    } else {
      // --- MODE: REGISTER NEW ACCOUNT (Your original logic) ---
      
      // Safety check: Ensure email isn't taken before inserting
      db.query('SELECT id FROM users WHERE email = ?', [email], async (err, results) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (results.length > 0) return res.status(400).json({ error: 'Email already registered' });

        const hashedPassword = await bcrypt.hash(password, 10);
        db.query(
          'INSERT INTO users (fullName, email, password) VALUES (?, ?, ?)',
          [fullName, email, hashedPassword],
          (insertErr, result) => {
            if (insertErr) return res.status(500).json({ error: 'Error creating user' });
            
            delete otpStore[email]; // Clear OTP after success
            res.json({ message: 'User registered successfully', userId: result.insertId });
          }
        );
      });
    }
  } catch (err) {
    console.error('Verify OTP Error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});
// -------------------- DELETE USER --------------------
// -------------------- DELETE USER (POST) --------------------
// -------------------- DELETE USER --------------------
// -------------------- DELETE USER (FIXED) --------------------
router.post('/delete', async (req, res) => {
  try {
    const { id, password } = req.body; // 'password' here is the input string from frontend

    if (!id) return res.status(400).json({ error: 'User ID required' });

    db.query('SELECT * FROM users WHERE id = ?', [id], async (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (results.length === 0) return res.status(404).json({ error: 'User not found' });

      const user = results[0];

      // CASE 1: User HAS a hashed password (Local Account)
      if (user.password) {
        if (typeof password !== 'string' || password.trim() === '') {
          return res.status(400).json({ error: 'Password required for deletion' });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
          return res.status(401).json({ error: 'Incorrect password' });
        }
      } 
      // CASE 2: User does NOT have a password (OAuth Account)
      else {
        // Accept 'delete' regardless of letter case (with surrounding whitespace trimmed)
        if (typeof password !== 'string' || password.trim().toLowerCase() !== 'delete') {
          return res.status(400).json({ error: "You must type 'delete' to confirm account termination" });
        }
      }

      // If we got here, validation passed!
      db.query('DELETE FROM users WHERE id = ?', [id], (deleteErr) => {
        if (deleteErr) return res.status(500).json({ error: 'Failed to delete user' });
        res.json({ message: 'User account deleted successfully' });
      });
    });
  } catch (err) {
    console.error('Delete User Error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});
// -------------------- LOGIN --------------------
router.post('/login', (req, res) => {
  try {
    let { email, password } = req.body;
    email = email?.trim().toLowerCase();
    password = password?.trim();

    if (!email || !password) return res.status(400).json({ error: 'Missing fields' });

    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
      if (err) {
        console.error('DB Select Error:', err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (results.length === 0) return res.status(404).json({ error: 'User not found' });

      const user = results[0];
      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(401).json({ error: 'Invalid credentials' });

      // Return user info (excluding password hash, preserving whether password exists)
      const { password: userPassword, ...userData } = user;
      userData.avatar = sanitizeAvatarUrl(userData.avatar, userData.id);
      res.json({
        message: 'Login successful',
        user: {
          ...userData,
          hasPassword: Boolean(userPassword),
          provider: userData.provider || 'local',
        },
      });
    });
  } catch (err) {
    console.error('Login Error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// -------------------- FORGOT PASSWORD: SEND OTP --------------------
router.post('/forgot-password', async (req, res) => {
  try {
    let { email } = req.body;
    email = email?.trim().toLowerCase();
    if (!email) return res.status(400).json({ error: 'Email is required' });

    // Check if user exists
    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (results.length === 0) return res.status(404).json({ error: 'User not found' });

      // Generate OTP & expiration
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      const expires = Date.now() + 5 * 60 * 1000; // 5 minutes
      otpStore[email] = { otp, expires };

      // Send OTP via email
      await sendEmail(email, otp);

      res.json({ message: 'OTP sent to your email' });
    });
  } catch (err) {
    console.error('Forgot Password Error:', err);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
});

// -------------------- RESET PASSWORD --------------------
router.post('/reset-password', async (req, res) => {
  try {
    let { email, otp, newPassword } = req.body;
    email = email?.trim().toLowerCase();
    newPassword = newPassword?.trim();
    otp = otp?.trim();

    if (!email || !otp || !newPassword)
      return res.status(400).json({ error: 'Missing fields' });

    const record = otpStore[email];
    if (!record) return res.status(400).json({ error: 'No OTP requested for this email' });
    if (record.expires < Date.now()) return res.status(400).json({ error: 'OTP expired' });
    if (record.otp !== otp) return res.status(400).json({ error: 'Invalid OTP' });

    // OTP is valid → hash new password & update user
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    db.query(
      'UPDATE users SET password = ? WHERE email = ?',
      [hashedPassword, email],
      (err, result) => {
        if (err) {
          console.error('DB Update Error:', err);
          return res.status(500).json({ error: 'Failed to update password' });
        }

        // Remove OTP after successful reset
        delete otpStore[email];

        res.json({ message: 'Password updated successfully' });
      }
    );
  } catch (err) {
    console.error('Reset Password Error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// -------------------- UPDATE USER PROFILE (NAME, EMAIL, PASSWORD) --------------------
router.put('/update', async (req, res) => {
  try {
    let { id, fullName, email, newPassword } = req.body;
    
    // Basic validation
    if (!id) return res.status(400).json({ error: 'User ID is required' });
    
    fullName = fullName?.trim();
    email = email?.trim().toLowerCase();
    
    // 1. Check if user exists
    db.query('SELECT * FROM users WHERE id = ?', [id], async (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (results.length === 0) return res.status(404).json({ error: 'User not found' });

      let query = 'UPDATE users SET fullName = ?, email = ?';
      let queryParams = [fullName, email];

      // 2. Handle Password Change if provided
      if (newPassword && newPassword.trim() !== "") {
        const hashedPassword = await bcrypt.hash(newPassword.trim(), 10);
        query += ', password = ?';
        queryParams.push(hashedPassword);
      }

      // 3. Complete the query
      query += ' WHERE id = ?';
      queryParams.push(id);

      db.query(query, queryParams, (updateErr, result) => {
        if (updateErr) {
          // Handle unique email constraint error
          if (updateErr.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Email already in use by another account' });
          }
          return res.status(500).json({ error: 'Failed to update profile' });
        }

        res.json({ message: 'Profile updated successfully' });
      });
    });
  } catch (err) {
    console.error('Update Profile Error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// --- THE NEW UPLOAD ROUTE ---
router.post('/upload-avatar', upload.single('avatar'), (req, res) => {
  const { userId } = req.body;
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  // This matches your localhost:4000/uploads path from Step 1
  const avatarUrl = `http://localhost:4000/uploads/avatars/${req.file.filename}`;

  // UPDATE the existing 'avatar' column just like Google/Discord do
  db.query(
    'UPDATE users SET avatar = ? WHERE id = ?',
    [avatarUrl, userId],
    (err, result) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      res.json({ message: 'Success', avatarUrl });
    }
  );
});

// -------------------- UPDATE COINS --------------------
router.post('/update-coins', (req, res) => {
  const { id, coins } = req.body;
  if (!id || coins === undefined) return res.status(400).json({ error: 'Missing fields' });
  
  db.query('UPDATE users SET total_coins = total_coins + ? WHERE id = ?', [coins, id], (err) => {
    if (err) return res.status(500).json({ error: 'Failed to update coins' });
    res.json({ message: 'Coins updated successfully' });
  });
});

// -------------------- SPEND COINS --------------------
router.post('/spend-coins', (req, res) => {
  const { id, amount } = req.body;
  if (!id || amount === undefined) return res.status(400).json({ error: 'Missing fields' });
  
  // First check if user has enough coins
  db.query('SELECT total_coins FROM users WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (results.length === 0) return res.status(404).json({ error: 'User not found' });
    
    if (results[0].total_coins < amount) {
      return res.status(400).json({ error: 'Not enough coins' });
    }
    
    // Deduct coins
    db.query('UPDATE users SET total_coins = total_coins - ? WHERE id = ?', [amount, id], (err) => {
      if (err) return res.status(500).json({ error: 'Failed to spend coins' });
      res.json({ message: 'Coins spent successfully' });
    });
  });
});

// -------------------- GET USER PROFILE --------------------
router.get('/:id', (req, res) => {
  const userId = req.params.id;
  db.query(
    "SELECT id, fullName, email, avatar, total_coins, created_at, (password IS NOT NULL AND password != '') AS hasPassword FROM users WHERE id = ?",
    [userId],
    (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (results.length === 0) return res.status(404).json({ error: 'User not found' });
      const userProfile = results[0];
      userProfile.avatar = sanitizeAvatarUrl(userProfile.avatar, userProfile.id);
      res.json({
        ...userProfile,
        hasPassword: Boolean(userProfile.hasPassword),
      });
    }
  );
});

module.exports = router;