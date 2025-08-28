const express = require('express');
const router = express.Router();
const controller = require('../controllers/reminderController');

router.get('/', controller.getReminders);
router.get('/:id', controller.getReminder);
router.post('/', controller.createReminder);
router.put('/:id', controller.updateReminder);
router.delete('/:id', controller.deleteReminder);

module.exports = router;
