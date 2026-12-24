const express = require("express");
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

const players = {};

io.on("connection", socket => {
  if (Object.keys(players).length >= 8) {
    socket.emit("full");
    socket.disconnect();
    return;
  }

  players[socket.id] = {
    x: Math.random() * 10 - 5,
    z: Math.random() * 8 - 4
  };

  socket.emit("currentPlayers", players);
  socket.broadcast.emit("playerJoined", {
    id: socket.id,
    ...players[socket.id]
  });

  socket.on("move", data => {
    if (!players[socket.id]) return;

    players[socket.id] = {
      x: Math.max(-14, Math.min(14, data.x)),
      z: Math.max(-9, Math.min(9, data.z))
    };

    socket.broadcast.emit("playerMoved", {
      id: socket.id,
      ...players[socket.id]
    });
  });

  socket.on("disconnect", () => {
    delete players[socket.id];
    io.emit("playerLeft", socket.id);
  });
});

server.listen(process.env.PORT || 3000);onst http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", socket => {
  socket.on("move", data => {
    socket.broadcast.emit("playerMoved", data);
  });

  socket.on("disconnect", () => {
    socket.broadcast.emit("playerLeft", socket.id);
  });
});

server.listen(process.env.PORT || 3000, () => {
  console.log("Football Street is running!");
});
