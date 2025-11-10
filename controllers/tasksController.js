let tasks = require("../data/tasks");

// 🟢 GET Semua Task
exports.getAllTasks = (req, res) => {
  res.status(200).json({
    status: "success",
    data: tasks
  });
};

// 🟢 GET Task Berdasarkan ID
exports.getTaskById = (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({
      status: "fail",
      message: "Task not found"
    });
  }

  res.status(200).json({
    status: "success",
    data: task
  });
};

// 🟢 POST (Tambah Task Baru)
exports.createTask = (req, res) => {
  const { title, deadline, status } = req.body;

  // Validasi wajib isi
  if (!title) {
    return res.status(400).json({
      status: "fail",
      message: "Field 'title' wajib diisi"
    });
  }

  if (!deadline) {
    return res.status(400).json({
      status: "fail",
      message: "Field 'deadline' wajib diisi"
    });
  }

  if (!status) {
    return res.status(400).json({
      status: "fail",
      message: "Field 'status' wajib diisi"
    });
  }

  const newTask = {
    id: tasks.length + 1,
    title,
    deadline,
    status
  };

  tasks.push(newTask);

  res.status(201).json({
    status: "success",
    data: newTask
  });
};

// 🟢 PUT (Update Task)
exports.updateTask = (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({
      status: "fail",
      message: "Task not found"
    });
  }

  const { title, deadline, status } = req.body;

  if (!title || !deadline || !status) {
    return res.status(400).json({
      status: "fail",
      message: "Semua field wajib diisi"
    });
  }

  task.title = title;
  task.deadline = deadline;
  task.status = status;

  res.status(200).json({
    status: "success",
    data: task
  });
};

// 🟢 DELETE Task
exports.deleteTask = (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      status: "fail",
      message: "Task not found"
    });
  }

  tasks.splice(index, 1);

  // No content response
  res.status(204).send();
};

// 🟢 GET Info API
exports.getInfo = (req, res) => {
  res.status(200).json({
    name: "UTS Web Service Engineering",
    author: "Raflyansyah Ismail",
    resource: "tasks",
    version: "1.0.0",
    description: "RESTful API untuk manajemen data tugas"
  });
};
