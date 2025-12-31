const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // On récupère l'URI MongoDB depuis le fichier .env
        const mongoUri = process.env.MONGODB_URI;
        if (!mongoUri) {
            throw new Error('MONGODB_URI is not defined in .env');
        }

        // Connexion à MongoDB (local ou Atlas)
        await mongoose.connect(mongoUri, {});
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.log('MongoDB connection failed:', error);
        process.exit(1);
    }
}

module.exports = connectDB;