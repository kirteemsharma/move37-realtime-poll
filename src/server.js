const express = require('express');
const http = require('http');
const { PrismaClient } = require('@prisma/client');
const dotenv = require('dotenv');
const cors = require('cors');
const { setupWebsocket } = require('./websocket');

dotenv.config();
const prisma = new PrismaClient();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/users', require('./routes/user'));
app.use('/polls', require('./routes/poll'));
app.use('/votes', require('./routes/vote'));

const server = http.createServer(app);
setupWebsocket(server, prisma);

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
