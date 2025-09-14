const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();
const prisma = new PrismaClient();

// Create Poll with options
router.post('/', async (req, res) => {
  const { question, isPublished, creatorId, options } = req.body;
  const poll = await prisma.poll.create({
    data: {
      question,
      isPublished,
      creator: { connect: { id: creatorId } },
      options: { create: options.map(text => ({ text })) }
    },
    include: { options: true }
  });
  res.json(poll);
});

// Get all polls + options
router.get('/', async (req, res) => {
  const polls = await prisma.poll.findMany({ include: { options: true } });
  res.json(polls);
});

// Get single poll with options + votes
router.get('/:id', async (req, res) => {
  const poll = await prisma.poll.findUnique({
    where: { id: Number(req.params.id) },
    include: { options: { include: { votes: true } } }
  });
  res.json(poll);
});

module.exports = router;
