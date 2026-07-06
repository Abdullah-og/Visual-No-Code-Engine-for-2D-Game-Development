require('dotenv').config();
const express = require('express');
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');
const db = require('./db');
const path = require('path');

// Import route modules
const userRoutes = require('./routes/users');
const projectRoutes = require('./routes/projects');
const authRoutes = require('./routes/auth');
const sceneRoutes = require('./routes/scenes');
const assetRoutes = require('./routes/assets');

const app = express();
const PORT = 4000;

// MIDDLEWARE
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"],
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));


app.use(session({
  secret: 'your-session-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    httpOnly: true
  }
}));


app.use(passport.initialize());
app.use(passport.session());


app.use('/users', userRoutes);
app.use('/projects', projectRoutes);
app.use('/auth', authRoutes);
app.use('/scenes', sceneRoutes);
app.use('/assets', assetRoutes);


app.get('/', (req, res) => res.send('Server is running!'));


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});