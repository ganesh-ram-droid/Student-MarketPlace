import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const imageSrc = product.image_url
    ? `${import.meta.env.VITE_API_BASE_URL || "http://localhost:3000"}${product.image_url}`
    : "https://via.placeholder.com/320x200?text=No+Image";

  return (
    <article className="card">
      <img className="card-img" src={imageSrc} alt={product.title} />
      <div className="card-body">
        <h3>{product.title}</h3>
        <p className="card-meta">{product.category}</p>
        <p className="card-price">Rs {Number(product.price).toLocaleString()}</p>
        <p className="card-meta">Seller: {product.seller_name}</p>
        <Link to={`/products/${product.id}`} className="btn btn-primary btn-full">
          View Details
        </Link>
      </div>
    </article>
  );
};

export default ProductCard;
