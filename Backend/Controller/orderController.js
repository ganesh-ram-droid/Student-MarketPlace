import { createOrderInterest, getMyInterests } from "../Models/orderModel.js";

export const expressInterest = async (req, res) => {
  try {
    const { productId, note } = req.body;

    if (!productId) {
      return res.status(400).json({ message: "productId is required" });
    }

    const orderId = await createOrderInterest({
      buyerId: req.user.id,
      productId,
      note,
    });

    return res.status(201).json({ message: "Interest sent to seller", orderId });
  } catch (error) {
    return res.status(500).json({ message: "Failed to create interest", error: error.message });
  }
};

export const myInterests = async (req, res) => {
  try {
    const orders = await getMyInterests(req.user.id);
    return res.json({ orders });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch interests", error: error.message });
  }
};
