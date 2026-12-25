const express = require('express');
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const app = express();

app.use(express.json());
// the JSON in HTTP request body is parsed, and
// converted into JS object i.e. req.body

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// REST api/endpoint -- Express route
app.get('/', (req, res) => {
  res.send('Hello from Express JS!');
});


app.get('/getAllUsers', async (req, res) => {
    try {
        const sqlQuery = `SELECT * FROM users`;

        const [result] = await db.execute(sqlQuery);

        res.status(200).json({
            success: true,
            users: result
        });

    } catch (error) {
        console.error('MySQL Error:', error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.get('/getUserById/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        const sqlQuery = `SELECT * FROM users WHERE id = ?`;

        const [result] = await db.execute(sqlQuery, [userId]);

        if (result.length === 0) {
            res.status(404).json({
                success: false,
                message: 'User not found'
            });
        } else {
            res.status(200).json({
                success: true,
                user: result[0]
            });
        }
    } catch (error) {
        console.error('MySQL Error:', error);
    }
});


app.get('/getUserByEmail/:email', async (req, res) => {
    try {
        const userEmail = req.params.email;
        const sqlQuery = `SELECT * FROM users WHERE email = ?`;

        const [result] = await db.execute(sqlQuery, [userEmail]);

        if (result.length === 0) {
            res.status(404).json({
                success: false,
                message: 'User not found'
            });
        } else {
            res.status(200).json({
                success: true,
                user: result[0]
            });
        }
    } catch (error) {
        console.error('MySQL Error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.post('/createUser', async (req, res) => {
    try {
        const { name, email, password, phone, designation, role } = req.body;

        const sqlQuery = `INSERT INTO users (name, email, password, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)`;

        const [result] = await db.execute(sqlQuery, [name, email, password, phone, designation, role]);

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            userId: result.insertId
        });
    } catch (error) {
        console.error('MySQL Error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// updateUser route
app.put('/updateUser/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        const { name, email, password, phone, designation, role } = req.body;

        const sqlQuery = 'Update users SET name = ?, email = ?, password = ?, phone = ?, designation = ?, role = ? WHERE id = ?';

        const [result] = await db.execute(sqlQuery, [name, email, password, phone, designation, role, userId]);

        if (result.affectedRows === 0) {    
            res.status(404).json({
                success: false,
                message: 'User not found'
            });
        } else {
            res.status(200).json({
                success: true,
                message: 'User updated successfully'
            });
        }
    } catch (error) {
        console.error('MySQL Error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// deleteUser route
app.delete('/deleteUser/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        const sqlQuery = 'DELETE FROM users WHERE id = ?';

        const [result] = await db.execute(sqlQuery, [userId]);

        if (result.affectedRows === 0) {
            res.status(404).json({
                success: false,
                message: 'User not found'
            });
        } else {
            res.status(200).json({
                success: true,
                message: 'User deleted successfully'
            });
        }
    } catch (error) {
        console.error('MySQL Error:', error);
        res.status(500).json({  
            success: false,
            message: error.message
        });
    }
});

// updateUserStatus route
app.put('/updateUserStatus/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        const { status } = req.body;

        const sqlQuery = 'UPDATE users SET status = ? WHERE id = ?';

        const [result] = await db.execute(sqlQuery, [status, userId]);

        if (result.affectedRows === 0) {
            res.status(404).json({
                success: false,
                message: 'User not found'
            });
        } else {
            res.status(200).json({
                success: true,
                message: 'User status updated successfully'
            });
        }
    } catch (error) {
        console.error('MySQL Error:', error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.listen(process.env.PORT, (err) => {
  if (!err) console.log(`server started at port ${process.env.PORT}`);
  else console.log('server error:', err);
});