const express = require('express');
const router = express.Router();

const {
  createConfession,
  getConfessions
} = require('../controllers/confessionController');

router.post('/confessions', createConfession);
router.get('/confessions', getConfessions);

module.exports = router;