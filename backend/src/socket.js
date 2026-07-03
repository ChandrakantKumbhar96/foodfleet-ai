const { Server } = require("socket.io");
const { corsOptions } = require("./config/cors");

function configureSockets(server) {
  const io = new Server(server, {
    cors: corsOptions
  });

  io.on("connection", (socket) => {
    socket.on("join", ({ userId, role, restaurantId, orderId }) => {
      if (userId) socket.join(`user:${userId}`);
      if (role) socket.join(`role:${role}`);
      if (restaurantId) socket.join(`restaurant:${restaurantId}`);
      if (orderId) socket.join(`order:${orderId}`);
    });

    socket.on("delivery:location", (payload) => {
      if (!payload?.orderId) return;
      io.to(`order:${payload.orderId}`).emit("delivery:location", {
        ...payload,
        timestamp: new Date().toISOString()
      });
    });
  });

  return io;
}

module.exports = { configureSockets };
