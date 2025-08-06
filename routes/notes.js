const express = require('express');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();
const filePath = './data/notes.json';


function getNotes() {
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data || '[]');
}


router.get('/', (req, res) => {
  const notes = getNotes();
  res.json(notes);
});


router.post('/', (req, res) => {
  const notes = getNotes();
  const newNote = { id: uuidv4(), ...req.body };
  notes.push(newNote);
  fs.writeFileSync(filePath, JSON.stringify(notes, null, 2));
  res.status(201).json(newNote);
});


router.put('/:id', (req, res) => {
  const notes = getNotes();
  const updated = notes.map(note =>
    note.id === req.params.id ? { ...note, ...req.body } : note
  );
  fs.writeFileSync(filePath, JSON.stringify(updated, null, 2));
  res.json({ message: 'Note updated' });
});


router.delete('/:id', (req, res) => {
  const notes = getNotes();
  const filtered = notes.filter(note => note.id !== req.params.id);
  fs.writeFileSync(filePath, JSON.stringify(filtered, null, 2));
  res.json({ message: 'Note deleted' });
});

module.exports = router;
