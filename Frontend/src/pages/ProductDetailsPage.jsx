import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    api.get(`/api/products/${id}`).then((res) => setProduct(res.data.product));
  }, [id]);

  const sendInterest = async () => {
    try {
      await api.post("/api/orders/interest", { productId: id, note });
      setStatus("Interest sent to seller");
      setNote("");
    } catch (error) {
      setStatus(error.response?.data?.message || "Failed to send interest");
    }
  };

  const sendMessage = async () => {
    if (!product) return;
    try {
      await api.post("/api/messages", {
        receiverId: product.seller_id,
        productId: product.id,
        message,
      });
      setStatus("Message sent");
      setMessage("");
    } catch (error) {
      setStatus(error.response?.data?.message || "Failed to send message");
    }
  };

  if (!product) {
    return <p className="center-note">Loading product...</p>;
  }

  const imageSrc = product.image_url
    ? `${import.meta.env.VITE_API_BASE_URL || "http://localhost:3000"}${product.image_url}`
    : "https://via.placeholder.com/500x300?text=No+Image";

  return (
    <section className="details-wrap">
      <img className="details-img" src={imageSrc} alt={product.title} />
      <div className="details-body">
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <p className="card-price">Rs {Number(product.price).toLocaleString()}</p>
        <p>Category: {product.category}</p>
        <p>Seller: {product.seller_name}</p>
        <p>Contact: {product.seller_email}</p>

        {user && user.id !== product.seller_id && (
          <div className="action-box">
            <h3>Contact Seller</h3>
            <textarea
              placeholder="Add interest note (optional)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <button className="btn btn-primary" type="button" onClick={sendInterest}>
              I'm Interested
            </button>

            <textarea
              placeholder="Send message to seller"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button className="btn btn-outline" type="button" onClick={sendMessage}>
              Send Message
            </button>
          </div>
        )}

        {status && <p className="center-note">{status}</p>}
      </div>
    </section>
  );
};

export default ProductDetailsPage;
