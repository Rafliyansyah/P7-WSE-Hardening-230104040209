const express = require("express");
const app = express();
const tasksRoutes = require("./routes/tasksRoutes");
const { getInfo } = require("./controllers/tasksController");

// Middleware untuk parsing JSON
app.use(express.json());

// Route utama untuk resource "tasks"
app.use("/api/tasks", tasksRoutes);

// Endpoint tambahan untuk informasi API
app.get("/api/info", getInfo);

// Jalankan server di port 3000
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
