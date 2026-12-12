const express = require('express');
const c = require('../controllers/taskController');

const router = express.Router();

router.route('/').post(c.createTask).get(c.getTasks);
router.route('/:id').get(c.getTaskById).put(c.replaceTask).patch(c.updateTask).delete(c.deleteTask);

module.exports = router;
