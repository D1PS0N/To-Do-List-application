const mongoose = require('mongoose');
const Task = require('../models/Task');

const ALLOWED_FIELDS = ['title', 'description', 'isCompleted', 'dueDate'];

// Only keep fields clients are allowed to set
const pickFields = (body = {}) =>
  ALLOWED_FIELDS.reduce((acc, key) => {
    if (body[key] !== undefined) acc[key] = body[key];
    return acc;
  }, {});

const notFound = (res) => res.status(404).json({ error: 'Task not found' });
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// POST /api/tasks
exports.createTask = async (req, res, next) => {
  try {
    const data = pickFields(req.body);
    if (typeof data.title !== 'string' || !data.title.trim()) {
      return res.status(400).json({ error: 'Validation failed', details: ['Title is required'] });
    }
    const task = await Task.create(data);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

// GET /api/tasks?completed=true|false
exports.getTasks = async (req, res, next) => {
  try {
    const filter = {};
    const { completed } = req.query;
    if (completed !== undefined) {
      if (!['true', 'false'].includes(completed)) {
        return res.status(400).json({ error: "Query 'completed' must be 'true' or 'false'" });
      }
      filter.isCompleted = completed === 'true';
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (err) {
    next(err);
  }
};

// GET /api/tasks/:id
exports.getTaskById = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return notFound(res);
    const task = await Task.findById(req.params.id);
    if (!task) return notFound(res);
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
};

// PUT /api/tasks/:id (full replace: title required)
exports.replaceTask = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return notFound(res);
    const data = pickFields(req.body);
    if (typeof data.title !== 'string' || !data.title.trim()) {
      return res.status(400).json({ error: 'Validation failed', details: ['Title is required'] });
    }
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      {
        title: data.title,
        description: data.description ?? undefined,
        isCompleted: data.isCompleted ?? false,
        dueDate: data.dueDate ?? undefined,
      },
      { new: true, runValidators: true }
    );
    if (!task) return notFound(res);
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/tasks/:id (partial update)
exports.updateTask = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return notFound(res);
    const data = pickFields(req.body);
    if (Object.keys(data).length === 0) {
      return res.status(400).json({ error: 'No valid fields provided to update' });
    }
    const task = await Task.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!task) return notFound(res);
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return notFound(res);
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return notFound(res);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
