import { useEffect, useState } from "react";
import api from "../api/client";

const emptyEdit = {
  title: "",
  description: "",
  price: "",
  category: "Books",
};

const MyListingsPage = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(emptyEdit);
  const [editImage, setEditImage] = useState(null);
  const [status, setStatus] = useState("");

  const fetchData = async () => {
    const [productsRes, ordersRes] = await Promise.all([
      api.get("/api/products/my/listings"),
      api.get("/api/orders/my"),
    ]);
    setProducts(productsRes.data.products);
    setOrders(ordersRes.data.orders);
  };

  useEffect(() => {
    fetchData().catch(() => setStatus("Failed to load your data"));
  }, []);

  const startEdit = (product) => {
    setEditingId(product.id);
    setEditForm({
      title: product.title,
      description: product.description,
      price: product.price,
      category: product.category,
    });
    setEditImage(null);
  };

  const saveEdit = async (id) => {
    const payload = new FormData();
    Object.entries(editForm).forEach(([key, value]) => payload.append(key, value));
    if (editImage) payload.append("image", editImage);

    await api.put(`/api/products/${id}`, payload);
    setEditingId(null);
    setStatus("Listing updated");
    fetchData();
  };

  const deleteListing = async (id) => {
    await api.delete(`/api/products/${id}`);
    setStatus("Listing deleted");
    fetchData();
  };

  return (
    <section>
      <h1>My Listings</h1>
      {status && <p className="center-note">{status}</p>}

      <div className="list-block">
        {products.map((product) => (
          <div key={product.id} className="list-item">
            {editingId === product.id ? (
              <div className="form-card">
                <input
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                />
                <textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                />
                <input
                  type="number"
                  value={editForm.price}
                  onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                />
                <select
                  value={editForm.category}
                  onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                >
                  <option value="Books">Books</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Furniture">Furniture</option>
                  <option value="Others">Others</option>
                </select>
                <input type="file" accept="image/*" onChange={(e) => setEditImage(e.target.files?.[0] || null)} />
                <button className="btn btn-primary" type="button" onClick={() => saveEdit(product.id)}>
                  Save
                </button>
              </div>
            ) : (
              <>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <p className="card-price">Rs {Number(product.price).toLocaleString()}</p>
                <p>{product.category}</p>
                <div className="inline-actions">
                  <button className="btn btn-outline" type="button" onClick={() => startEdit(product)}>
                    Edit
                  </button>
                  <button className="btn btn-danger" type="button" onClick={() => deleteListing(product.id)}>
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <h2>My Interested Products</h2>
      <div className="list-block">
        {orders.map((order) => (
          <div key={order.id} className="list-item">
            <h3>{order.title}</h3>
            <p>Price: Rs {Number(order.price).toLocaleString()}</p>
            <p>Seller: {order.seller_name}</p>
            <p>Email: {order.seller_email}</p>
            <p>Status: {order.status}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MyListingsPage;
