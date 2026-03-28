import Message from "../models/message.model.js";

export const getMessages = async (req, res) => {
  const myId = req.user.id;
  const otherId = req.params.userId;

  const messages = await Message.find({
    $or: [
      { senderId: myId, receiverId: otherId },
      { senderId: otherId, receiverId: myId }
    ]
  }).sort({ createdAt: 1 });

  res.json(messages);
};