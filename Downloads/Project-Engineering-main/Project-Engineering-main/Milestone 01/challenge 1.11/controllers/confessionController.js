const {
  createConfessionService,
  getAllConfessionsService
} = require('../services/confessionService');

const createConfession = async (req, res) => {
  try {
    const result = await createConfessionService(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getConfessions = async (req, res) => {
  try {
    const data = await getAllConfessionsService();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createConfession,
  getConfessions
};