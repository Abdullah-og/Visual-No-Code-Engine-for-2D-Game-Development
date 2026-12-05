const express = require('express');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const DiscordStrategy = require('passport-discord').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const fs = require('fs');
const path = require('path');

const db = require('../db');

function hasExistingLocalAvatar(avatarUrl) {
  if (!avatarUrl || typeof avatarUrl !== 'string') return false;
  if (!avatarUrl.includes('/uploads/avatars/')) return true;
  const filename = avatarUrl.split('/uploads/avatars/').pop().split('?')[0];
  if (!filename) return false;
  return fs.existsSync(path.join(__dirname, '..', 'public', 'uploads', 'avatars', filename));
}

const router = express.Router();

// --------------------
// SERIALIZE / DESERIALIZE
// --------------------
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  db.query('SELECT * FROM users WHERE id = ?', [id], (err, results) => {
    if (err) return done(err);
    if (!results.length) return done(null, false); // ✅ FIX
    done(null, results[0]);
  });
});

// --------------------
// GOOGLE STRATEGY
// --------------------
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: "http://localhost:4000/auth/google/callback"
}, (accessToken, refreshToken, profile, done) => {

  const email = profile.emails?.[0]?.value?.toLowerCase();
  const fullName = profile.displayName;
  const avatar = profile.photos?.[0]?.value;

  if (!email) return done(new Error("No email from Google"), null);

  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) return done(err);

    if (results.length > 0) {
      const existingUser = results[0];
      const hasValidLocalCustom = existingUser.avatar && existingUser.avatar.includes('/uploads/avatars/') && hasExistingLocalAvatar(existingUser.avatar);
      if (!hasExistingLocalAvatar(existingUser.avatar)) {
        existingUser.avatar = null;
      }
      if (avatar && (!existingUser.avatar || !hasValidLocalCustom)) {
        db.query('UPDATE users SET avatar = ? WHERE id = ?', [avatar, existingUser.id], (uErr) => {
          if (!uErr) existingUser.avatar = avatar;
          return done(null, existingUser);
        });
      } else {
        return done(null, existingUser);
      }
    } else {
      db.query(
        'INSERT INTO users (fullName, email, password, avatar) VALUES (?, ?, ?, ?)',
        [fullName, email, null, avatar],
        (err, result) => {
          if (err) return done(err);

          db.query('SELECT * FROM users WHERE id = ?', [result.insertId], (err2, rows) => {
            if (err2) return done(err2);
            return done(null, rows[0]);
          });
        }
      );
    }
  });
}));

// --------------------
// DISCORD STRATEGY
// --------------------
passport.use(new DiscordStrategy({
  clientID: process.env.DISCORD_CLIENT_ID,
  clientSecret: process.env.DISCORD_CLIENT_SECRET,
  callbackURL: "http://localhost:4000/auth/discord/callback",
  scope: ['identify', 'email']
}, (accessToken, refreshToken, profile, done) => {

  if (!profile.email) {
    return done(new Error("Discord email not available"), null);
  }

  const email = profile.email.toLowerCase();
  const fullName = profile.username;
  const avatar = profile.avatar
    ? `https://cdn.discordapp.com/avatars/${profile.id}/${profile.avatar}.png`
    : null;

  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) return done(err);

    if (results.length > 0) {
      const existingUser = results[0];
      const hasValidLocalCustom = existingUser.avatar && existingUser.avatar.includes('/uploads/avatars/') && hasExistingLocalAvatar(existingUser.avatar);
      if (!hasExistingLocalAvatar(existingUser.avatar)) {
        existingUser.avatar = null;
      }
      if (avatar && (!existingUser.avatar || !hasValidLocalCustom)) {
        db.query('UPDATE users SET avatar = ? WHERE id = ?', [avatar, existingUser.id], (uErr) => {
          if (!uErr) existingUser.avatar = avatar;
          return done(null, existingUser);
        });
      } else {
        return done(null, existingUser);
      }
    } else {
      db.query(
        'INSERT INTO users (fullName, email, password, avatar) VALUES (?, ?, ?, ?)',
        [fullName, email, null, avatar],
        (err, result) => {
          if (err) return done(err);

          db.query('SELECT * FROM users WHERE id = ?', [result.insertId], (err2, rows) => {
            if (err2) return done(err2);
            return done(null, rows[0]);
          });
        }
      );
    }
  });
}));

// --------------------
// GITHUB STRATEGY
// --------------------


passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: "http://localhost:4000/auth/github/callback",
    scope: ['user:email'] // request email
  },
  (accessToken, refreshToken, profile, done) => {
    try {
      // Make sure email is available
      if (!profile.emails || !profile.emails.length) {
        return done(new Error("GitHub email not available"), null);
      }

      const email = profile.emails[0].value.toLowerCase();
      const fullName = profile.displayName || profile.username;
      const avatar = profile.photos?.[0]?.value || null;

      // Check if user exists
      db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
        if (err) return done(err);
        if (results.length > 0) return done(null, results[0]);

        // Insert new user
        db.query(
          'INSERT INTO users (fullName, email, password, avatar) VALUES (?, ?, ?, ?)',
          [fullName, email, null, avatar],
          (err, result) => {
            if (err) return done(err);
            db.query('SELECT * FROM users WHERE id = ?', [result.insertId], (err2, rows) => {
              if (err2) return done(err2);
              return done(null, rows[0]);
            });
          }
        );
      });
    } catch (err) {
      return done(err, null);
    }
  }
));

// --------------------
// ROUTES
// --------------------

function serializeOAuthUser(dbUser, provider) {
  if (!dbUser) return null;
  const { password, ...userData } = dbUser;
  if (userData.avatar && !hasExistingLocalAvatar(userData.avatar)) {
    userData.avatar = null;
  }
  return {
    ...userData,
    provider,
    hasPassword: Boolean(password),
  };
}

// Google
router.get('/google', (req, res, next) => {
  const prompt = req.query.prompt || 'select_account';
  passport.authenticate('google', { 
    scope: ['profile', 'email'],
    prompt: prompt
  })(req, res, next);
});

router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: '/auth/google/failure' }),
  (req, res) => {
    res.send(`
      <script>
        if (window.opener) {
          window.opener.postMessage(
            { user: ${JSON.stringify(serializeOAuthUser(req.user, 'google'))} },
            "*"
          );
          setTimeout(() => window.close(), 100);
        } else {
          window.location.href = "http://localhost:5173/dashboard";
        }
      </script>
    `);
  }
);

// Google failure
router.get('/google/failure', (req, res) => {
  res.send(`
    <script>
      if (window.opener) {
        window.opener.postMessage({ error: "Google login was cancelled or failed" }, "*");
        setTimeout(() => window.close(), 100);
      } else {
        alert("Google login cancelled");
        window.location.href = "http://localhost:5173/login";
      }
    </script>
  `);
});

// Discord
router.get('/discord', passport.authenticate('discord'));

router.get(
  '/discord/callback',
  passport.authenticate('discord', { failureRedirect: '/auth/discord/failure' }),
  (req, res) => {
    res.send(`
      <script>
        if (window.opener) {
          window.opener.postMessage({ user: ${JSON.stringify(serializeOAuthUser(req.user, 'discord'))} }, "*");
          setTimeout(() => window.close(), 100);
        } else {
          window.location.href = "http://localhost:5173/dashboard";
        }
      </script>
    `);
  }
);

// Discord failure
router.get('/discord/failure', (req, res) => {
  res.send(`
      <script>
      if (window.opener) {
        window.opener.postMessage({ error: "Discord login was cancelled or failed" }, "*");
        setTimeout(() => window.close(), 100);
      } else {
        alert("Login cancelled");
        window.location.href = "http://localhost:5173/login";
      }
    </script>
  `);
});

// GitHub
router.get('/github', (req, res, next) => {
  passport.authenticate('github', {
    scope: ['user:email'],
    prompt: 'login' 
  })(req, res, next);
});

router.get(
  '/github/callback',
  passport.authenticate('github', { failureRedirect: '/auth/github/failure' }),
  (req, res) => {
    res.send(`
      <script>
        if (window.opener) {
          window.opener.postMessage({ user: ${JSON.stringify(serializeOAuthUser(req.user, 'github'))} }, "*");
          setTimeout(() => window.close(), 100);
        } else {
          window.location.href = "http://localhost:5173/dashboard";
        }
      </script>
    `);
  }
);

// GitHub failure (user cancelled)
router.get('/github/failure', (req, res) => {
  res.send(`
    <script>
      if (window.opener) {
        window.opener.postMessage({ error: "GitHub login was cancelled or failed" }, "*");
        setTimeout(() => window.close(), 100);
      } else {
        alert("GitHub login cancelled");
        window.location.href = "http://localhost:5173/login";
      }
    </script>
  `);
});

module.exports = router;