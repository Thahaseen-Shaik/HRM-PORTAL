const { Sequelize } = require('sequelize');
const path = require('path');
const dotenv = require('dotenv');
dotenv.config();

// Use SQLite for easier setup (no external database required)
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../hrm_portal.db'),
    logging: false, // Set to true if you want to see SQL queries in the console
});

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log(`SQLite Connected: ${sequelize.config.storage}`);
    } catch (error) {
        console.error(`Error connecting to SQLite: ${error.message}`);
        process.exit(1);
    }
};

module.exports = { sequelize, connectDB };
