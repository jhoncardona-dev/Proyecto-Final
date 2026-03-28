const BASE = "http://localhost:3000/api/products";

export const getProducts = async (search = "", category = "") => {
  const params = new URLSearchParams();
  if (search) params.append("search", search);
  if (category && category !== "Todas") params.append("category", category);
  const res = await fetch(`${BASE}?${params}`);
  if (!res.ok) throw new Error("Error al obtener productos");
  return res.json();
};

export const getProduct = async (id) => {
  const res = await fetch(`${BASE}/${id}`);
  if (!res.ok) throw new Error("Producto no encontrado");
  return res.json();
};

export const createProduct = async (data) => {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) { const err = await res.json(); throw new Error(err.error || "Error al crear producto"); }
  return res.json();
};

export const updateProduct = async (id, data) => {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) { const err = await res.json(); throw new Error(err.error || "Error al actualizar producto"); }
  return res.json();
};

export const deleteProduct = async (id) => {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error al eliminar producto");
  return res.json();
};
