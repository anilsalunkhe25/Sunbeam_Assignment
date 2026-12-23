const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

async function getAllUsers() {
    try {
        const [rows] = await db.execute('SELECT * FROM student');
        return rows;
    } catch (error) {
        console.error('Error fetching users:', error);
    }
}

async function getUserByEmail(email) {
    try {
        const sql = 'SELECT * FROM student WHERE email = ?';
        const [rows] = await db.execute(sql, [email]);
        return rows[0] || null; // Return the first user found with the given email
    } catch (error) {
        console.error('Error fetching user by email:', error);
    }
}

async function createUser(user) {
    try {
        const sql = 'INSERT INTO student (name, email, password) VALUES (?, ?, ?)';
        const [result] = await db.execute(sql, [user.name, user.email, user.password]);
        return result.insertId; // Return the ID of the newly created user
    } catch (error) {
        console.error('Error creating user:', error);
    }
}

async function updatePassword(email, newPassword) {
    try {
        const sql = 'UPDATE student SET password = ? WHERE email = ?';
        const [result] = await db.execute(sql, [newPassword, email]);
        return result.affectedRows > 0; // Return true if the password was updated
    } catch (error) {
        console.error('Error updating password:', error);
    }
}

async function main() {
    try {
        const users = await getAllUsers();
        console.log('All users:', users);

        // const email = 'anil@gmail.com';
        // const user = await getUserByEmail(email);
        // if (user) {
        //     console.log(`User found with email ${email}:`, user);
        // } else {
        //     console.log(`No user found with email ${email}`);
        // }

        const count = await getAllUsers();
        console.log('Total users:', count.length);
    } catch (error) {
        console.error('Error in main function:', error);
    }
}

main()