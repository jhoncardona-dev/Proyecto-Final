import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../services/productService";

export default function Categories() {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setError("No se pudo conectar con el servidor"))
      .finally(() => setLoading(false));
  }, []);

  const grouped = products.reduce((acc, product) => {
    const cat = product.category || "Sin categoria";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(product);
    return acc;
  }, {});

  const formatPrice = (price) =>
    Number(price).toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

  if (loading) return <div className="loading">Cargando categorias...</div>;

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Categorias</h1>
          <p className="page-subtitle">{Object.keys(grouped).length} categorias · {products.length} productos en total</p>
        </div>
      </div>
      {error && <div className="alert alert-error">{error}</div>}
      {Object.keys(grouped).length === 0 ? (
        <div className="empty">
          <div className="empty-icon">◻</div>
          <h3>No hay productos aun</h3>
          <p>Agrega productos para verlos agrupados aqui</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
                <span className="product-category">{category}</span>
                <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>{items.length} {items.length === 1 ? "producto" : "productos"}</span>
              </div>
              <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "12px", overflow: "hidden" }}>
                {items.map((product, index) => (
                  <div key={product.id} style={{ display: "flex", alignItems: "center", padding: "14px 20px", borderTop: index === 0 ? "none" : "1px solid var(--border)", gap: "16px" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 500, fontSize: "14px" }}>{product.name}</div>
                      {product.description && <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>{product.description}</div>}
                    </div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: "15px", color: "var(--accent)", fontWeight: 500, whiteSpace: "nowrap" }}>{formatPrice(product.price)}</div>
                    <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/editar/${product.id}`)}>Editar</button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
