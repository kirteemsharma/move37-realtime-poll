const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();
const prisma = new PrismaClient();

// Submit a vote for an option
router.post('/', async (req, res) => {
  const { userId, pollId, optionId } = req.body;
  try {
    const vote = await prisma.vote.create({
      data: { userId, pollId, optionId }
    });
    res.json(vote);
  } catch (err) {
    res.status(400).json({ error: 'User can vote only once per poll.' });
  }
});

module.exports = router;
