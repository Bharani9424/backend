const noteService = require('../services/note.service');

async function getAllNotes(req, res, next) {
  try {
    const notes = await noteService.getAllNotes(req.query.category);
    return res.status(200).json(notes);
  } catch (error) {
    return next(error);
  }
}

async function getNoteById(req, res, next) {
  try {
    const note = await noteService.getNoteById(req.params.id);
    if (!note) {
      const error = new Error('Note not found');
      error.statusCode = 404;
      throw error;
    }

    return res.status(200).json(note);
  } catch (error) {
    return next(error);
  }
}

async function createNote(req, res, next) {
  try {
    const note = await noteService.createNote(req.body ?? {});
    return res.status(201).json(note);
  } catch (error) {
    return next(error);
  }
}

async function updateNote(req, res, next) {
  try {
    const note = await noteService.updateNote(req.params.id, req.body ?? {});
    if (!note) {
      const error = new Error('Note not found');
      error.statusCode = 404;
      throw error;
    }

    return res.status(200).json(note);
  } catch (error) {
    return next(error);
  }
}

async function deleteNote(req, res, next) {
  try {
    const deletedNote = await noteService.deleteNote(req.params.id);
    if (!deletedNote) {
      const error = new Error('Note not found');
      error.statusCode = 404;
      throw error;
    }

    return res.status(200).json({
      message: 'Note deleted successfully',
      note: deletedNote,
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};
