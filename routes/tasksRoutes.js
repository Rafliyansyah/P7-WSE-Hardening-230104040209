const express = require("express");
const router = express.Router();
const taskController = require("../controllers/tasksController");

// ✅ GET semua task
router.get("/", taskController.getAllTasks);

// ✅ GET task berdasarkan ID
router.get("/:id", taskController.getTaskById);

// ✅ POST (tambah task baru)
router.post("/", taskController.createTask);

// ✅ PUT (update task berdasarkan ID)
router.put("/:id", taskController.updateTask);

// ✅ DELETE (hapus task berdasarkan ID)
router.delete("/:id", taskController.deleteTask);

module.exports = router;
