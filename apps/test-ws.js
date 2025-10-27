const { io } = require("socket.io-client");

const socket = io("ws://localhost:3001", {
  transports: ["websocket"],
});

socket.on("connect", () => {
  console.log("✅ Connected to server");

  socket.emit("keyPressed", { key: "a" });
});

socket.on("statsUpdate", (data) => {
  console.log("📊 Stats:", data);
});

socket.on("disconnect", () => {
  console.log("❌ Disconnected");
});
