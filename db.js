const mongoose = require('mongoose');

const mongoURL = 'mongodb://localhost:27017/hotels';

//set up MongoDB connection
mongoose.connect(mongoURL);

const db = mongoose.connection;

//Define event listeners for the connection

db.on('connected', () => {
    console.log('Connected to MongoDB Server');
    
});

db.on('error', (err) => {
    console.log('MongoDB connection error:' ,err);
    
});

db.on('disconnected', () => {
    console.log('MongoDB disconnected');
    
});

// Export the database connection
module.exports = db;