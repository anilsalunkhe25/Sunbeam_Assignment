const express = require('express');
const app = express();
const pool = require('./db.js');
const dotenv = require('dotenv');
dotenv.config();

app.use(express.json());


app.get('/getAllModules', getAllModules = async (req, res) => {
  const [rows] = await pool.query(
    `SELECT m.*, c.course_name
     FROM modules m
     INNER JOIN courses c ON c.course_id = m.course_id
     ORDER BY m.module_id DESC`
  );
  res.json(rows);
});

app.get('/getModuleById/:moduleId', async (req, res) => {
  const { moduleId } = req.params;
  if (!isPositiveInteger(moduleId)) return res.status(400).json({ message: "moduleId must be a positive integer" });

  const [rows] = await pool.execute(
    `SELECT m.*, c.course_name FROM modules m
     INNER JOIN courses c ON c.course_id = m.course_id
     WHERE m.module_id = ?`, [moduleId]
  );
  if (!rows.length) return res.status(404).json({ message: "Module not found" });
  res.json(rows[0]);
});

app.get('/getModulesByCourse/:courseId', async (req, res) => {
  const { courseId } = req.params;
  if (!isPositiveInteger(courseId)) return res.status(400).json({ message: "courseId must be a positive integer" });

  const [rows] = await pool.execute("SELECT * FROM modules WHERE course_id = ? ORDER BY module_id", [courseId]);
  res.json(rows);
});

app.post('/createModule', async (req, res) => {
  const { courseId, moduleName, description, plannedHours } = req.body;
  if (!isPositiveInteger(courseId) || !moduleName || plannedHours === undefined || !isNonNegativeInteger(plannedHours)) {
    return res.status(400).json({ message: "courseId, moduleName and a non-negative plannedHours are required" });
  }

  const [result] = await pool.execute(
    "INSERT INTO modules (course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?)",
    [Number(courseId), String(moduleName).trim(), description || null, Number(plannedHours)]
  );
  res.status(201).json({ message: "Module created successfully", moduleId: result.insertId });
});

app.put('/updateModule/:moduleId', async (req, res) => {
  const { moduleId } = req.params;
  const { moduleName, description, plannedHours } = req.body;
  if (!isPositiveInteger(moduleId)) return res.status(400).json({ message: "moduleId must be a positive integer" });
  if (!moduleName || plannedHours === undefined || !isNonNegativeInteger(plannedHours)) {
    return res.status(400).json({ message: "moduleName and a non-negative plannedHours are required" });
  }

  const [result] = await pool.execute(
    "UPDATE modules SET module_name = ?, description = ?, planned_hours = ? WHERE module_id = ?",
    [String(moduleName).trim(), description || null, Number(plannedHours), moduleId]
  );
  if (!result.affectedRows) return res.status(404).json({ message: "Module not found" });
  res.json({ message: "Module updated successfully", affectedRows: result.affectedRows });
});

app.put('/updateModuleStatus/:moduleId', async (req, res) => {
  const { moduleId } = req.params;
  const { status } = req.body;
  if (!isPositiveInteger(moduleId)) return res.status(400).json({ message: "moduleId must be a positive integer" });
  if (!isValidStatus(status)) return res.status(400).json({ message: "status must be active or inactive" });

  const [result] = await pool.execute("UPDATE modules SET status = ? WHERE module_id = ?", [String(status).toLowerCase(), moduleId]);
  if (!result.affectedRows) return res.status(404).json({ message: "Module not found" });
  res.json({ message: "Module status updated successfully", affectedRows: result.affectedRows });
});

app.delete('/deleteModule/:moduleId', async (req, res) => {
  const { moduleId } = req.params;
  if (!isPositiveInteger(moduleId)) return res.status(400).json({ message: "moduleId must be a positive integer" });

  const [result] = await pool.execute("DELETE FROM modules WHERE module_id = ?", [moduleId]);
  if (!result.affectedRows) return res.status(404).json({ message: "Module not found" });
  res.json({ message: "Module deleted successfully", affectedRows: result.affectedRows });
});



app.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on port ${process.env.PORT || 3000}`);
})
