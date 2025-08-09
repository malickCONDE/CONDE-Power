// routes/logements.js
const express = require('express');
const router = express.Router();
const Logement = require('../models/Logement');

// ➕ Créer un logement
router.post('/', async (req, res) => {
  try {
    const logement = new Logement(req.body);
    const saved = await logement.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 📄 Lire tous les logements
router.get('/', async (req, res) => {
  const logements = await Logement.find();
  res.json(logements);
});

// 📄 Lire un logement par ID
router.get('/:id', async (req, res) => {
  try {
    const logement = await Logement.findById(req.params.id);
    if (!logement) return res.status(404).json({ message: 'Non trouvé' });
    res.json(logement);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✏️ Modifier totalement un logement (PUT)
router.put('/:id', async (req, res) => {
  try {
    const updated = await Logement.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true, overwrite: true
    });
    if (!updated) return res.status(404).json({ message: 'Non trouvé' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 🛠 Modifier partiellement (PATCH)
router.patch('/:id', async (req, res) => {
  try {
    const updated = await Logement.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Non trouvé' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 🗑 Supprimer
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Logement.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Non trouvé' });
    res.json({ message: 'Supprimé avec succès' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
