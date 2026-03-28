import { useNavigate } from "react-router-dom";

export default function ProductCard({ product, onDelete }) {
  const navigate = useNavigate();
  const formatPrice = (price) =>
    Number(price).toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

  return (
    <div className="product-card">
      <span className="product-category">{product.category}</span>
      <div className="product-name">{product.name}</div>
      <div className="product-price">{formatPrice(product.price)}</div>
      {product.description && <div className="product-desc">{product.description}</div>}
      <div className="product-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/editar/${product.id}`)}>Editar</button>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(product.id)}>Eliminar</button>
      </div>
    </div>
  );
}
