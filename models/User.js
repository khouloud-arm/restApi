const mongoose = require('mongoose');

// Schéma Mongoose pour représenter un utilisateur dans MongoDB
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim : true,
        unique : true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim : true
    },
    password:{
        type: String,
        required: true,
        trim : true
    },
    phone:{
        type:Number

}}, { timestamps: true });

// Création du modèle (collection: users)
const User = mongoose.model('User', userSchema);
module.exports = User;
