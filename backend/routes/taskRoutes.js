const express = require('express');
const { createTask, getTasks } = require('../controller/taskController');
const router = express.Router();


router.post('/createTask', createTask);
router.get('/getTasks', getTasks);

module.exports = router;