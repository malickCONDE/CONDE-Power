const mongoose = require('mongoose');

const annonceSchema = new mongoose.Schema({
  titre: String,
  description: String,
  type: { type: String, enum: ['location', 'vente', 'colocation'] },
  prix: Number,
  adresse: String,
  ville: String,
  surface: Number,
  chambres: Number,
  photos: [String],
  date_publication: { type: Date, default: Date.now },
  disponible: { type: Boolean, default: true },
  proprietaire: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('Annonce', annonceSchema);
