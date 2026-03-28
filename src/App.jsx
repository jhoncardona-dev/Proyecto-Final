import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import ProductList from "./pages/ProductList";
import ProductForm from "./pages/ProductForm";
import Categories  from "./pages/Categories";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">Gestor <span>Productos</span></div>
      <NavLink to="/" end className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Productos</NavLink>
      <NavLink to="/nuevo" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Nuevo producto</NavLink>
      <NavLink to="/categorias" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Categorias</NavLink>
    </aside>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <Sidebar />
        <main className="main">
          <Routes>
            <Route path="/"           element={<ProductList />} />
            <Route path="/nuevo"      element={<ProductForm />} />
            <Route path="/editar/:id" element={<ProductForm />} />
            <Route path="/categorias" element={<Categories />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
