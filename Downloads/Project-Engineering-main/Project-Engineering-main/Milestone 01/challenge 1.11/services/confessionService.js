const validateConfessionInput = (confessionData) => {
  if (!confessionData || !confessionData.text) {
    throw new Error('Confession text is required');
  }
};

const sanitizeConfessionText = (text) => {
  return text.trim();
};

const createConfessionService = async (confessionData) => {
  validateConfessionInput(confessionData);

  const cleanedText = sanitizeConfessionText(confessionData.text);

  return {
    message: 'Confession created successfully',
    confession: {
      ...confessionData,
      text: cleanedText
    }
  };
};

const getAllConfessionsService = async () => {
  return [];
};

module.exports = {
  createConfessionService,
  getAllConfessionsService
};