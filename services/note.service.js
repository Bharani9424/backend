const Note = require('../models/note.model');

function getAllNotes(category) {
  const filter = category ? { category } : {};
  return Note.find(filter);
}

function getNoteById(id) {
  return Note.findById(id);
}

function createNote(data) {
  return new Note(data).save();
}

function updateNote(id, updates) {
  return Note.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });
}

function deleteNote(id) {
  return Note.findByIdAndDelete(id);
}

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};
