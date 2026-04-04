import {
  createProduct,
  deleteProductById,
  getProductById,
  getProducts,
  getProductsBySeller,
  updateProductById,
} from "../Models/productModel.js";

const allowedCategories = ["Books", "Electronics", "Furniture", "Others"];

const getImageUrl = (req) => {
  if (!req.file) return null;
  return `/uploads/${req.file.filename}`;
};

export const addProduct = async (req, res) => {
  try {
    const { title, description, price, category } = req.body;

    if (!title || !description || !price || !category) {
      return res.status(400).json({ message: "title, description, price and category are required" });
    }

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const productId = await createProduct({
      title,
      description,
      price: Number(price),
      category,
      imageUrl: getImageUrl(req),
      sellerId: req.user.id,
    });

    const product = await getProductById(productId);
    return res.status(201).json({ product });
  } catch (error) {
    return res.status(500).json({ message: "Failed to add product", error: error.message });
  }
};

export const listProducts = async (req, res) => {
  try {
    const { search = "", category = "All", sort = "date_desc", page = 1, limit = 10 } = req.query;

    const data = await getProducts({ search, category, sort, page, limit });
    return res.json(data);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch products", error: error.message });
  }
};

export const getProduct = async (req, res) => {
  try {
    const product = await getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    return res.json({ product });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch product", error: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { title, description, price, category } = req.body;

    if (!title || !description || !price || !category) {
      return res.status(400).json({ message: "title, description, price and category are required" });
    }

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const updated = await updateProductById({
      id: req.params.id,
      sellerId: req.user.id,
      title,
      description,
      price: Number(price),
      category,
      imageUrl: getImageUrl(req),
    });

    if (!updated) {
      return res.status(403).json({ message: "Not allowed or product not found" });
    }

    const product = await getProductById(req.params.id);
    return res.json({ product });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update product", error: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const deleted = await deleteProductById({ id: req.params.id, sellerId: req.user.id });

    if (!deleted) {
      return res.status(403).json({ message: "Not allowed or product not found" });
    }

    return res.json({ message: "Product deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete product", error: error.message });
  }
};

export const myListings = async (req, res) => {
  try {
    const products = await getProductsBySeller(req.user.id);
    return res.json({ products });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch your listings", error: error.message });
  }
};
