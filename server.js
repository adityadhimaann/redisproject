require('dotenv').config();
const express = require('express');
const redis = require('redis');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Redis Client Setup
const client = redis.createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

client.on('error', (err) => console.error('Redis Client Error', err));

(async () => {
    try {
        await client.connect();
        console.log('Connected to Redis');
    } catch (err) {
        console.error('Could not connect to Redis', err);
    }
})();

const NOTES_KEY = 'sticky_notes';

// API Routes

// GET all notes
app.get('/api/notes', async (req, res) => {
    try {
        const notes = await client.hGetAll(NOTES_KEY);
        // Transform the hash object into an array of objects
        const notesArray = Object.keys(notes).map(id => JSON.parse(notes[id]));
        res.json(notesArray);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch notes' });
    }
});

// POST (Create or Update) a note
app.post('/api/notes', async (req, res) => {
    try {
        const note = req.body;
        if (!note.id) {
            return res.status(400).json({ error: 'Note ID is required' });
        }
        await client.hSet(NOTES_KEY, note.id, JSON.stringify(note));
        res.json({ success: true, note });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to save note' });
    }
});

// DELETE a note
app.delete('/api/notes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await client.hDel(NOTES_KEY, id);
        res.json({ success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete note' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
