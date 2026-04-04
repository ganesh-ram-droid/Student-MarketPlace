import { createMessage, getConversation } from "../Models/messageModel.js";

export const sendMessage = async (req, res) => {
  try {
    const { receiverId, productId, message } = req.body;

    if (!receiverId || !productId || !message) {
      return res.status(400).json({ message: "receiverId, productId and message are required" });
    }

    const messageId = await createMessage({
      senderId: req.user.id,
      receiverId,
      productId,
      message,
    });

    return res.status(201).json({ message: "Message sent", messageId });
  } catch (error) {
    return res.status(500).json({ message: "Failed to send message", error: error.message });
  }
};

export const getMessages = async (req, res) => {
  try {
    const { productId, otherUserId } = req.query;

    if (!productId || !otherUserId) {
      return res.status(400).json({ message: "productId and otherUserId are required" });
    }

    const messages = await getConversation({
      productId,
      userA: req.user.id,
      userB: Number(otherUserId),
    });

    return res.json({ messages });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch messages", error: error.message });
  }
};
