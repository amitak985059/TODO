const Task = require('../models/taskModel');
module.exports = {
  createTask: async (req, res) => {
    // Task creation logic
    const { title, description } = req.body;
    const newTask = new Task({ title, description });
    await newTask.save();
    res.status(201).json(newTask);
  },
  getTasks: async (req, res) => {
    // Get tasks logic
    const tasks = await Task.find();
    res.status(200).json(tasks);
  }
};
