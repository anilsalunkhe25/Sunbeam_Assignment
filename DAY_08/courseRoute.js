const express = require('express');
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();
const pool = require('./db.js');

const isPositiveInteger = (value) => {
    const num = Number(value);
    return Number.isInteger(num) && num > 0;
}

const isNonNegativeInteger = (value) => {
    const num = Number(value);
    return Number.isInteger(num) && num >= 0;
}

const app = express();

app.use(express.json());
// the JSON in HTTP request body is parsed, and
// converted into JS object i.e. req.body

app.get('/getAllCourses', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM coursess ORDER BY course_id DESC');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

app.get('/getCourseById/:courseId', async (req, res) => {
    const { courseId } = req.params;
    // if (!isPositiveInteger(courseId)) 
    //     return res.status(400).json({
    //  message: "courseId must be a positive integer" 
    // });

    const [rows] = await pool.execute("SELECT * FROM coursess WHERE course_id = ?", [courseId]);
    if (!rows.length) return res.status(404).json({ message: "Course not found" });
    res.json(rows[0]);
});

app.post('/createCourse', async (req, res) => {
    const { courseName, description, startDate, endDate, totalPlannedHours } = req.body;
    if (!courseName || totalPlannedHours === undefined || !isNonNegativeInteger(totalPlannedHours)) {
        return res.status(400).json({ message: "courseName and a non-negative totalPlannedHours are required" });
    }
    if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
        return res.status(400).json({ message: "endDate cannot be before startDate" });
    }

    const [result] = await pool.execute(
        "INSERT INTO coursess (course_name, description, start_date, end_date, total_planned_hours) VALUES (?, ?, ?, ?, ?)",
        [String(courseName).trim(), description || null, startDate || null, endDate || null, Number(totalPlannedHours)]
    );
    res.status(201).json({ message: "Course created successfully", courseId: result.insertId });

});


app.put('/updateCourse/:courseId', async (req, res) => {
    const { courseId } = req.params;
    const { courseName, description, startDate, endDate, totalPlannedHours } = req.body;
    if (!isPositiveInteger(courseId)) 
        return res.status(400).json({ message: "courseId must be a positive integer" });
    
    if (!courseName || totalPlannedHours === undefined || !isNonNegativeInteger(totalPlannedHours)) {
        return res.status(400).json({ message: "courseName and a non-negative totalPlannedHours are required" });
    }
    
    if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
        return res.status(400).json({ message: "endDate cannot be before startDate" });
    }

    const [result] = await pool.execute(
        "UPDATE coursess SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? WHERE course_id = ?",
        [String(courseName).trim(), description || null, startDate || null, endDate || null, Number(totalPlannedHours), courseId]
    );
    if (!result.affectedRows) return res.status(404).json({ message: "Course not found" });
    res.json({ message: "Course updated successfully", affectedRows: result.affectedRows });
});

app.put('/updateCourseStatus/:courseId', async (req, res) => {
    const { courseId } = req.params;
    const { status } = req.body;
    if (!isPositiveInteger(courseId)) return res.status(400).json({ message: "courseId must be a positive integer" });
    if (!isValidStatus(status)) return res.status(400).json({ message: "status must be active or inactive" });

    const [result] = await pool.execute("UPDATE coursess SET status = ? WHERE course_id = ?", [String(status).toLowerCase(), courseId]);
    if (!result.affectedRows) return res.status(404).json({ message: "Course not found" });
    res.json({ message: "Course status updated successfully", affectedRows: result.affectedRows });
});

app.delete('/deleteCourse/:courseId', async (req, res) => {
    const { courseId } = req.params;
    if (!isPositiveInteger(courseId)) 
        return res.status(400).json({ message: "courseId must be a positive integer" });

    const [result] = await pool.execute("DELETE FROM coursess WHERE course_id = ?", [courseId]);
    
    if (!result.affectedRows) 
        return res.status(404).json({ message: "Course not found" });
    res.json({ message: "Course deleted successfully", affectedRows: result.affectedRows });
});

app.get('/getCoursesByStatus/:status', async (req, res) => {
    const { status } = req.params;
    if (!isValidStatus(status)) 
        return res.status(400).json({ message: "status must be active or inactive" });

    const [rows] = await pool.execute("SELECT * FROM coursess WHERE status = ? ORDER BY course_id DESC", [String(status).toLowerCase()]);
    res.json(rows);
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});