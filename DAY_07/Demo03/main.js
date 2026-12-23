const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

async function displayAllUsers() {
    try {
        const db = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const [rows, cols] = await db.execute("SELECT * FROM student");
        console.log(rows);
        console.log("---------------------------------------");
        console.log(cols);
        await db.end();
        console.log("Database connection closed.");

    } catch (err) {
        console.error("Error:", err.message);
    }   
}


console.log("main begins!")
displayAllUsers()