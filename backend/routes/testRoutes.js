const express = require('express');
const router = express.Router();

// GET /api/test route
router.get('/test', (req, res) => {
  res.json({ message: "GaadiWala API is running" });
});

module.exports = router;
