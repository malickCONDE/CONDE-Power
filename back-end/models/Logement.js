// models/Logement.js
const mongoose = require('mongoose');

const logementSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  description: String,
  adresse: String,
  prix: Number,
  dateAjout: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Logement', logementSchema);
