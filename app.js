
require('dotenv').config();
const express = require('express');
const db = require('./db');
const { logger, notFound, errorHandler } = require('./middleware');
const { authRouter, productRouter } = require('./routes');
const app = express(); 
const port = process.env.PORT || 4000; 
app.use(express.json()); 
app.get('/',(req,res)=>{
    res.send('server is runnimg now')
})
app.use(logger); 
app.use('/', authRouter); 
app.use('/products', productRouter); 
app.use(notFound); 
app.use(errorHandler); 
async function startServer() {
let connection;

try {
connection = await db.getConnection(); 
console.log('Database connected successfully');
} catch (error) {
console.error('Database connection failed:', error.code || error.message);
process.exitCode = 1; 
return; 
} finally {
if (connection) connection.release(); 
}
}
app.listen(port, () => { 
console.log(`Server running at http://localhost:${port}`);
});
startServer(); 
