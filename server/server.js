const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const multer = require('multer');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(helmet({
  crossOriginResourcePolicy: false,
}));
app.use(morgan('dev'));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database Connection
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'visual_music_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Create tables on startup
async function initDB() {
  try {
    const connection = await pool.getConnection();
    console.log('Connected to MySQL database');

    await connection.query(`CREATE TABLE IF NOT EXISTS users (
      id INT PRIMARY KEY AUTO_INCREMENT,
      username VARCHAR(50) UNIQUE NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      avatar_url VARCHAR(255),
      bio TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`);

    await connection.query(`CREATE TABLE IF NOT EXISTS songs (
      id INT PRIMARY KEY AUTO_INCREMENT,
      title VARCHAR(255) NOT NULL,
      artist VARCHAR(255) NOT NULL,
      album VARCHAR(255),
      duration INT,
      file_url VARCHAR(255) NOT NULL,
      cover_art VARCHAR(255),
      genre VARCHAR(100),
      play_count INT DEFAULT 0,
      uploaded_by INT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (uploaded_by) REFERENCES users(id)
    )`);

    await connection.query(`CREATE TABLE IF NOT EXISTS playlists (
      id INT PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(255) NOT NULL,
      description TEXT,
      is_public BOOLEAN DEFAULT FALSE,
      cover_art VARCHAR(255),
      created_by INT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (created_by) REFERENCES users(id)
    )`);

    await connection.query(`CREATE TABLE IF NOT EXISTS playlist_songs (
      playlist_id INT,
      song_id INT,
      added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (playlist_id, song_id),
      FOREIGN KEY (playlist_id) REFERENCES playlists(id) ON DELETE CASCADE,
      FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE
    )`);

    await connection.query(`CREATE TABLE IF NOT EXISTS likes (
      user_id INT,
      song_id INT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (user_id, song_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE
    )`);

    connection.release();
  } catch (err) {
    console.error('Error initializing database:', err);
  }
}

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
      [username, email, passwordHash]
    );
    const token = jwt.sign({ id: result.insertId }, process.env.JWT_SECRET || 'secret_key');
    res.json({ token, user: { id: result.insertId, username, email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body; // In current modal, 'username' is the identifier field
    const [users] = await pool.query('SELECT * FROM users WHERE email = ? OR username = ?', [username, username]);
    
    if (users.length === 0) return res.status(401).json({ message: 'User not found' });
    
    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
    
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret_key');
    res.json({ token, user: { id: user.id, username: user.username, email: user.email, avatar_url: user.avatar_url } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Song Routes
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = file.fieldname === 'audio' ? 'uploads/audio' : 'uploads/covers';
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

app.post('/api/songs', upload.fields([{ name: 'audio', maxCount: 1 }, { name: 'cover', maxCount: 1 }]), async (req, res) => {
  try {
    const { title, artist, album, genre, userId } = req.body;
    const audioUrl = `/uploads/audio/${req.files.audio[0].filename}`;
    const coverUrl = req.files.cover ? `/uploads/covers/${req.files.cover[0].filename}` : null;
    
    const [result] = await pool.query(
      'INSERT INTO songs (title, artist, album, genre, file_url, cover_art, uploaded_by) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [title, artist, album, genre, audioUrl, coverUrl, userId]
    );
    res.json({ id: result.insertId, title, artist, audioUrl, coverUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/songs', async (req, res) => {
  try {
    const [songs] = await pool.query('SELECT s.*, u.username as uploader FROM songs s LEFT JOIN users u ON s.uploaded_by = u.id ORDER BY s.created_at DESC');
    res.json(songs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/songs/trending', async (req, res) => {
  try {
    const [songs] = await pool.query('SELECT * FROM songs ORDER BY play_count DESC LIMIT 10');
    res.json(songs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/songs/:id/play', async (req, res) => {
  try {
    await pool.query('UPDATE songs SET play_count = play_count + 1 WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Playlist Routes
app.post('/api/playlists', async (req, res) => {
  try {
    const { name, description, userId } = req.body;
    const [result] = await pool.query(
      'INSERT INTO playlists (name, description, created_by) VALUES (?, ?, ?)',
      [name, description, userId]
    );
    res.json({ id: result.insertId, name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/playlists/:id', async (req, res) => {
  try {
    const [playlists] = await pool.query('SELECT * FROM playlists WHERE id = ?', [req.params.id]);
    const [songs] = await pool.query(
      'SELECT s.* FROM songs s JOIN playlist_songs ps ON s.id = ps.song_id WHERE ps.playlist_id = ?',
      [req.params.id]
    );
    res.json({ ...playlists[0], songs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  initDB().then(() => {
    // Ensure upload directories exist
    const fs = require('fs');
    ['uploads', 'uploads/audio', 'uploads/covers'].forEach(dir => {
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    });
  });
});
