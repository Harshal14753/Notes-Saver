const express = require('express')
const routes = express.Router()
const Notes = require('../models/note');
const { handleGetAllNotes, handleAddNote, handleUpdateNote, handleDeleteNote } = require('../controllers/note');

routes
    .route("/")
    .get(handleGetAllNotes)
    .post(handleAddNote);

routes
    .route("/:id")
    .put(handleUpdateNote)
    .delete( handleDeleteNote);

routes.get("/add-note", (req, res) => {
    res.render("add-note", { note: null });
});

routes.get("/edit-note/:id", async (req, res) => {
    const id = req.params.id;
    const note =  await Notes.findById(id);
    res.render("add-note", { note });
})
module.exports = routes;