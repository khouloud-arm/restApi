const express = require('express');
require('dotenv').config();

// Import du modèle Mongoose (collection Users)
const User = require('./models/User');

// Connexion à la base de données MongoDB
const connectDB = require('./config/connectDB');

const app = express();

// Middleware: permet de lire le JSON dans le body (POST/PUT)
app.use(express.json());

// On se connecte à MongoDB au démarrage
connectDB();

// =========================
//  ROUTES REST (CRUD USERS)
// =========================

// GET: RETOURNER TOUS LES UTILISATEURS
app.get('/api/users', async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({ msg: 'List of users', users });
    } catch (error) {
        res.status(500).json({ msg: 'Server error', error });
    }
});

// POST: AJOUTER UN NOUVEAU UTILISATEUR À LA BASE DE DONNÉES
app.post('/api/users', async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        // Contrôle minimal des champs obligatoires
        if (!name || !email || !password) {
            return res.status(400).json({ msg: 'name, email et password sont requis' });
        }

        const newUser = new User({ name, email, password, phone });
        await newUser.save();

        res.status(201).json({ msg: 'User added successfully', user: newUser });
    } catch (error) {
        res.status(500).json({ msg: 'Server error', error });
    }
});

// PUT: ÉDITER UN UTILISATEUR PAR ID
app.put('/api/users/:id', async (req, res) => {
    try {
        const { id } = req.params;

        // $set => met à jour uniquement les champs fournis
        const updatedUser = await User.findByIdAndUpdate(
            id,
            { $set: { ...req.body } },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ msg: 'User not found' });
        }

        res.status(200).json({ msg: 'User updated', user: updatedUser });
    } catch (error) {
        res.status(500).json({ msg: 'Server error', error });
    }
});

// DELETE: SUPPRIMER UN UTILISATEUR PAR ID
app.delete('/api/users/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const deletedUser = await User.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({ msg: 'User not found' });
        }

        res.status(200).json({ msg: 'User deleted', user: deletedUser });
    } catch (error) {
        res.status(500).json({ msg: 'Server error', error });
    }
});

// Démarrer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, (err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log(`Server is running on port ${PORT}`);
});