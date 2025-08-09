const mongoose = require('mongoose');

const alerteSchema = new mongoose.Schema({
  utilisateur: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  ville: String,
  type: String,
  min_prix: Number,
  max_prix: Number,
  date_creation: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Alerte', alerteSchema);
