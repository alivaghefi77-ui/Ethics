const app = require('./app');
const mongoose = require('mongoose');

const requiredEnv = ['MONGODB_URI', 'JWT_SECRET', 'JWT_REFRESH_SECRET'];
const missing = requiredEnv.filter((v) => !process.env[v]);
if (missing.length) {
    console.error('Missing required environment variables:', missing.join(', '));
    console.error('Please create a .env file or set these variables in your environment. See .env.example for guidance.');
    process.exit(1);
}

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    });