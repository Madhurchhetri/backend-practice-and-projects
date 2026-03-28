import Message from "../models/message.model.js";
import {
  addUser,
  removeUser,
  getUser,
  getAllUsers
} from "../utils/users.js";

const initSocket = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // JOIN
    socket.on("join", ({ userId, username }) => {
      addUser(userId, socket.id, username);
      io.emit("onlineUsers", getAllUsers());
    });

    // SEND MESSAGE
    socket.on("sendMessage", async ({ senderId, receiverId, message }) => {

      const newMsg = await Message.create({
        senderId,
        receiverId,
        message,
        status: "sent"
      });

      const receiver = getUser(receiverId);

      if (receiver) {
        await Message.findByIdAndUpdate(newMsg._id, { status: "delivered" });

        io.to(receiver.socketId).emit("receiveMessage", {
          ...newMsg._doc,
          status: "delivered"
        });
      }

      // sender ko bhi bhejo
      socket.emit("receiveMessage", newMsg);
    });

    // SEEN
    socket.on("seen", async ({ messageId }) => {
      await Message.findByIdAndUpdate(messageId, { status: "seen" });
    });

    // TYPING
    socket.on("typing", ({ senderId, receiverId }) => {
      const receiver = getUser(receiverId);

      if (receiver) {
        io.to(receiver.socketId).emit("typing", senderId);
      }
    });

    // GROUP JOIN
    socket.on("joinGroup", (groupId) => {
      socket.join(groupId);
    });

    // GROUP MESSAGE
    socket.on("groupMessage", async ({ groupId, senderId, message }) => {

      await Message.create({
        senderId,
        groupId,
        message,
        isGroup: true
      });

      io.to(groupId).emit("groupMessage", {
        senderId,
        message
      });
    });

    // DISCONNECT
    socket.on("disconnect", () => {
      removeUser(socket.id);
      io.emit("onlineUsers", getAllUsers());
    });
  });
};

export default initSocket;