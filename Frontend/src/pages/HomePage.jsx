import { useEffect, useState } from "react";
import api from "../api/client";
import ProductCard from "../components/ProductCard";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("date_desc");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ total: 0, limit: 8 });
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/products", {
        params: { search, category, sort, page, limit: 8 },
      });
      setProducts(res.data.products);
      setMeta({ total: res.data.total, limit: res.data.limit });
    } catch (error) {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [category, sort, page]);

  const totalPages = Math.max(1, Math.ceil(meta.total / meta.limit));

  const onSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchProducts();
  };

  return (
    <section>
      <div className="hero">
        <h1>Buy and sell with students near you</h1>
        <p>Books, electronics, furniture and more from your campus community.</p>
      </div>

      <form className="filters" onSubmit={onSearch}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products" />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Books">Books</option>
          <option value="Electronics">Electronics</option>
          <option value="Furniture">Furniture</option>
          <option value="Others">Others</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="date_desc">Newest</option>
          <option value="date_asc">Oldest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
        <button className="btn btn-primary" type="submit">
          Search
        </button>
      </form>

      {loading ? (
        <p className="center-note">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="center-note">No products found.</p>
      ) : (
        <div className="grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <div className="pagination">
        <button className="btn btn-outline" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
          Prev
        </button>
        <span>
          Page {page} / {totalPages}
        </span>
        <button className="btn btn-outline" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
          Next
        </button>
      </div>
    </section>
  );
};

export default HomePage;
