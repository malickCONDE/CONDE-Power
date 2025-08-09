// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const logementRoutes = require('./routes/logements');

const app = express();

// Middleware pour analyser les données JSON
app.use(express.json());

// Connexion à MongoDB avec vérification
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Connexion à MongoDB réussie.'))
.catch((err) => console.error('❌ Erreur de connexion à MongoDB :', err.message));

// Route de base (pour test Postman)
app.get('/', (req, res) => {
  res.status(200).json({
    message: "Bienvenue sur l'API CONDE-Logement 🚀"
  });
});

// Routes liées aux logements (toutes les méthodes seront définies dans logements.js)
app.use('/logements', logementRoutes);

// Port dynamique via .env ou fallback 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
