const mongoose = require('mongoose');

const favoriSchema = new mongoose.Schema({
  utilisateur: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  annonce: { type: mongoose.Schema.Types.ObjectId, ref: 'Annonce' },
  date_ajout: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Favori', favoriSchema);
