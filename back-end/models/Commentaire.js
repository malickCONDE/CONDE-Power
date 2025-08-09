const mongoose = require('mongoose');

const commentaireSchema = new mongoose.Schema({
  auteur: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  annonce: { type: mongoose.Schema.Types.ObjectId, ref: 'Annonce' },
  texte: String,
  note: Number,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Commentaire', commentaireSchema);
