const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const app = express();
const path = require("path")


//need a raw http server to attach socket.io
const server = http.createServer(app); //gives us more control

//normal http route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname,"index.html"));
});

//attach socket.io to the same http server
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

//when client connects
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  //(on) Listen for events
  socket.on("message", (msg) => {
    //broadcast to everyone (those who all are connected) (including sender)
    socket.broadcast.emit("new-message", msg);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  })

});



server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
