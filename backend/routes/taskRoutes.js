const express = require("express");
const fs = require("fs");
const path = require("path");
const { randomUUID } = require("crypto");

const router = express.Router();

const dbFile = path.join(__dirname, "../data/db.json");

function readData() {
    return JSON.parse(fs.readFileSync(dbFile, "utf8"));
}

function saveData(data) {
    fs.writeFileSync(dbFile, JSON.stringify(data, null, 2));
}

// Get all tasks
router.get("/", (req, res) => {
    const data = readData();
    res.json(data.tasks);
});

// Add a new task
router.post("/", (req, res) => {
    const { title, priority, dueDate } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({ message: "Task title is required" });
    }

    const data = readData();

    const newTask = {
        id: randomUUID(),
        title: title.trim(),
        priority: priority || "Medium",
        dueDate: dueDate || "",
        status: "Pending",
        createdAt: new Date().toISOString()
    };

    data.tasks.push(newTask);
    saveData(data);

    res.status(201).json(newTask);
});

// Update a task
router.put("/:id", (req, res) => {
    const data = readData();

    const index = data.tasks.findIndex(
        task => task.id === req.params.id
    );

    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    data.tasks[index] = {
        ...data.tasks[index],
        ...req.body,
        id: data.tasks[index].id
    };

    saveData(data);
    res.json(data.tasks[index]);
});

// Delete a task
router.delete("/:id", (req, res) => {
    const data = readData();

    const filteredTasks = data.tasks.filter(
        task => task.id !== req.params.id
    );

    if (filteredTasks.length === data.tasks.length) {
        return res.status(404).json({ message: "Task not found" });
    }

    data.tasks = filteredTasks;
    saveData(data);

    res.json({ message: "Task deleted successfully" });
});

module.exports = router;