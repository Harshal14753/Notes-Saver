const Note = require('../models/note');

async function handleGetAllNotes(req, res) {
    // Find all notes by user ID in decreasing order of creation time
    const notes = await Note.find({createdBy: req.user._id}).sort({ createdAt: -1 });
    console.log(notes);
    return res.render("dashboard", { notes });
}

async function handleAddNote(req, res) {
    const { title, description, content } = req.body;
    console.log(title, description, content);

    await Note.create({
        title,
        description,
        content,
        createdBy: req.user._id
    });
    return res.redirect("/api/notes");
} 

async function handleUpdateNote(req, res) {
    const id = req.params.id;
    const { title, description, content } = req.body;

    await Note.findByIdAndUpdate(id, {
        title,
        description,
        content
    });
    return res.redirect("/api/notes");
}

async function handleDeleteNote(req, res) {
    const id = req.params.id;
    await Note.findByIdAndDelete(id);
    return res.redirect("/api/notes");
}

module.exports = {
    handleGetAllNotes, 
    handleAddNote, 
    handleUpdateNote,
    handleDeleteNote
};