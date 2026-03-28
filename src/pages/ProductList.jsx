import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getProducts, deleteProduct } from "../services/productService";

const CATEGORIES = ["Todas", "Electronica", "Ropa", "Hogar", "Alimentacion", "Deportes", "Otro"];

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState("Todas");
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState("");
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getProducts(search, category);
      setProducts(data);
    } catch (err) {
      setError("No se pudo conectar con el servidor. Esta corriendo el backend?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, [search, category]);

  const handleDelete = async (id) => {
    if (!confirm("Seguro que quieres eliminar este producto?")) return;
    try {
      await deleteProduct(id);
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      setError("Error al eliminar el producto");
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Productos</h1>
          <p className="page-subtitle">{products.length} productos encontrados</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate("/nuevo")}>+ Nuevo producto</button>
      </div>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="toolbar">
        <div className="search-box">
          <input className="input" placeholder="Buscar por nombre..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="filter-pills">
          {CATEGORIES.map((cat) => (
            <button key={cat} className={"pill" + (category === cat ? " active" : "")} onClick={() => setCategory(cat)}>{cat}</button>
          ))}
        </div>
      </div>
      {loading ? (
        <div className="loading">Cargando productos...</div>
      ) : products.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">◻</div>
          <h3>No hay productos</h3>
          <p>Agrega tu primer producto con el boton de arriba</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </>
  );
}
