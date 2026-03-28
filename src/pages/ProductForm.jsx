import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProduct, createProduct, updateProduct } from "../services/productService";

const CATEGORIES = ["Electronica", "Ropa", "Hogar", "Alimentacion", "Deportes", "Otro"];
const emptyForm  = { name: "", price: "", category: "", description: "" };

export default function ProductForm() {
  const { id }      = useParams();
  const isEditing   = Boolean(id);
  const navigate    = useNavigate();
  const [form,        setForm]        = useState(emptyForm);
  const [errors,      setErrors]      = useState({});
  const [loading,     setLoading]     = useState(false);
  const [fetching,    setFetching]    = useState(isEditing);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (!isEditing) return;
    getProduct(id)
      .then((data) => setForm({ name: data.name || "", price: data.price || "", category: data.category || "", description: data.description || "" }))
      .catch(() => setServerError("No se encontro el producto"))
      .finally(() => setFetching(false));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim())            err.name     = "El nombre es requerido";
    if (!form.price)                  err.price    = "El precio es requerido";
    else if (Number(form.price) <= 0) err.price    = "El precio debe ser mayor a 0";
    if (!form.category)               err.category = "Selecciona una categoria";
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    const err = validate();
    if (Object.keys(err).length > 0) { setErrors(err); return; }
    setLoading(true);
    try {
      isEditing ? await updateProduct(id, form) : await createProduct(form);
      navigate("/");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="loading">Cargando producto...</div>;

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">{isEditing ? "Editar producto" : "Nuevo producto"}</h1>
          <p className="page-subtitle">{isEditing ? "Modifica los campos que necesites" : "Completa los datos del producto"}</p>
        </div>
      </div>
      {serverError && <div className="alert alert-error">{serverError}</div>}
      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field full">
              <label className="label">Nombre del producto</label>
              <input className={"input" + (errors.name ? " error" : "")} name="name" value={form.name} onChange={handleChange} placeholder="Ej: Teclado mecanico" />
              {errors.name && <span className="error-msg">{errors.name}</span>}
            </div>
            <div className="field">
              <label className="label">Precio</label>
              <input className={"input" + (errors.price ? " error" : "")} name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} placeholder="Ej: 150000" />
              {errors.price && <span className="error-msg">{errors.price}</span>}
            </div>
            <div className="field">
              <label className="label">Categoria</label>
              <select className={"input" + (errors.category ? " error" : "")} name="category" value={form.category} onChange={handleChange}>
                <option value="">-- Selecciona --</option>
                {CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              {errors.category && <span className="error-msg">{errors.category}</span>}
            </div>
            <div className="field full">
              <label className="label">Descripcion (opcional)</label>
              <textarea className="input" name="description" value={form.description} onChange={handleChange} placeholder="Caracteristicas del producto..." rows={3} style={{ resize: "vertical" }} />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => navigate("/")}>Cancelar</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? "Guardando..." : isEditing ? "Guardar cambios" : "Crear producto"}</button>
          </div>
        </form>
      </div>
    </>
  );
}
