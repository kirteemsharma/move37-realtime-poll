const { Server } = require('socket.io');

function pollVotesById(prisma, pollId) {
  // Aggregate votes for each option
  return prisma.poll.findUnique({
    where: { id: pollId },
    include: { options: { include: { votes: true } } }
  });
}

function setupWebsocket(server, prisma) {
  const io = new Server(server, { cors: { origin: '*' } });

  io.on('connection', (socket) => {
    // Listen for join-poll event
    socket.on('join-poll', async (pollId) => {
      socket.join('poll-' + pollId);
      // Send initial state
      const poll = await pollVotesById(prisma, pollId);
      io.to('poll-' + pollId).emit('update', poll);
    });

    // Listen for vote event
    socket.on('vote', async ({ userId, pollId, optionId }) => {
      try {
        // Record vote via Prisma (ignore error if already voted)
        await prisma.vote.create({ data: { userId, pollId, optionId } });
      } catch {}
      // Broadcast updated poll
      const poll = await pollVotesById(prisma, pollId);
      io.to('poll-' + pollId).emit('update', poll);
    });
  });
}

module.exports = { setupWebsocket };
