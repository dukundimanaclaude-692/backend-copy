require('dotenv').config();
const pool = require('mysql2/promise').createPool({
host: process.env.DB_HOST || '127.0.0.1', 
port: process.env.DB_PORT || 3306,
user: process.env.DB_USER || 'root', 
password: process.env.DB_PASSWORD || '',
database: process.env.DB_NAME || 'backend_demo', 
decimalNumbers: true, 
waitForConnections: true, 
connectionLimit: 10, 
});
module.exports = pool; 