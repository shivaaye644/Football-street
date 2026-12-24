const express = require("express");
const http = require("http");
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
