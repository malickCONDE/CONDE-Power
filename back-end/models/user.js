const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nom: String,
  prenom: String,
  email: { type: String, unique: true },
  mot_de_passe: String,
  role: { type: String, enum: ['client', 'propriétaire', 'admin'], default: 'client' },
  telephone: String,
  avatar: String,
  date_inscription: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
