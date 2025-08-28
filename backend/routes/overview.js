const express = require('express');
const router = express.Router();
const controller = require('../controllers/overviewController');

router.get('/', controller.getOverview);
router.post('/', controller.createOverview);
router.put('/:id', controller.updateOverview);
router.delete('/:id', controller.deleteOverview);

module.exports = router;
