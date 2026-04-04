import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client";

const AddProductPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "Books",
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = new FormData();
      payload.append("title", form.title);
      payload.append("description", form.description);
      payload.append("price", form.price);
      payload.append("category", form.category);
      if (image) payload.append("image", image);

      await api.post("/api/products", payload);
      navigate("/my-listings");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-wrap">
      <h1>Add Product</h1>
      <form className="form-card" onSubmit={onSubmit}>
        <input name="title" placeholder="Title" onChange={onChange} required />
        <textarea name="description" placeholder="Description" onChange={onChange} required />
        <input name="price" type="number" step="0.01" min="0" placeholder="Price" onChange={onChange} required />
        <select name="category" onChange={onChange} value={form.category}>
          <option value="Books">Books</option>
          <option value="Electronics">Electronics</option>
          <option value="Furniture">Furniture</option>
          <option value="Others">Others</option>
        </select>
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} />
        {error && <p className="error-text">{error}</p>}
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? "Saving..." : "Create Listing"}
        </button>
      </form>
    </section>
  );
};

export default AddProductPage;
