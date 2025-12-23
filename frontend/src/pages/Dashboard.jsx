import { useEffect, useState } from "react";
import { getProducts } from "../api/productApi";
import axios from "axios";

const API_URL = "http://localhost:5001/api/products";

export default function Dashboard() {
    const [products, setProducts] = useState([]);

    const [form, setForm] = useState({
        name: "",
        category: "",
        price: "",
        quantity: ""
    });

    const [editingId, setEditingId] = useState(null);

    // 🔹 Pagination + filter state
    const [page, setPage] = useState(1);
    const [limit] = useState(5);
    const [totalPages, setTotalPages] = useState(1);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");

    // 🔹 Fetch products whenever page/search/category changes
    useEffect(() => {
        fetchProducts();
    }, [page, search, category]);

    const fetchProducts = async () => {
        try {
            const res = await getProducts({
                page,
                limit,
                search,
                category
            });

            setProducts(res.data);
            setTotalPages(res.pagination.totalPages);
        } catch (err) {
            console.error("Fetch failed", err);
            setProducts([]);
        }
    };

    // ---------------- ADD / UPDATE ----------------
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (editingId) {
            await axios.put(`${API_URL}/${editingId}`, form);
        } else {
            await axios.post(API_URL, form);
        }

        setForm({ name: "", category: "", price: "", quantity: "" });
        setEditingId(null);
        fetchProducts();
    };

    // ---------------- EDIT ----------------
    const handleEdit = (product) => {
        setForm({
            name: product.name,
            category: product.category,
            price: product.price,
            quantity: product.quantity
        });
        setEditingId(product._id);
    };

    // ---------------- DELETE ----------------
    const handleDelete = async (id) => {
        if (!confirm("Delete this product?")) return;
        await axios.delete(`${API_URL}/${id}`);
        fetchProducts();
    };

    // ---------------- DASHBOARD METRICS (page-based) ----------------
    const totalProducts = products.length;
    const totalValue = products.reduce(
        (sum, p) => sum + p.price * p.quantity,
        0
    );
    const lowStock = products.filter(p => p.quantity < 10).length;

    return (
        <div className="p-6 bg-gray-100 min-h-screen">

            {/* DASHBOARD CARDS */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                <Card
                    title="Total Products"
                    value={totalProducts}
                    color="bg-blue-600"
                />
                <Card
                    title="Inventory Value"
                    value={`₹${totalValue}`}
                    color="bg-green-600"
                />
                <Card
                    title="Low Stock"
                    value={lowStock}
                    color={lowStock > 0 ? "bg-red-600" : "bg-gray-400"}
                />
            </div>

            {/* SEARCH + FILTER */}
            <div className="bg-white p-4 rounded shadow mb-4 flex gap-4">
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={search}
                    onChange={e => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                    className="border p-2 rounded w-1/3"
                />

                <select
                    value={category}
                    onChange={e => {
                        setCategory(e.target.value);
                        setPage(1);
                    }}
                    className="border p-2 rounded"
                >
                    <option value="">All Categories</option>
                    <option value="Food">Food</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Clothing">Clothing</option>
                </select>
            </div>

            {/* ADD / EDIT FORM */}
            <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6">
                <h2 className="font-bold mb-3">
                    {editingId ? "Edit Product" : "Add Product"}
                </h2>

                <div className="grid grid-cols-4 gap-3">
                    <input
                        placeholder="Name"
                        className="border p-2 rounded"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                    />

                    <input
                        placeholder="Category"
                        className="border p-2 rounded"
                        value={form.category}
                        onChange={e => setForm({ ...form, category: e.target.value })}
                    />

                    <input
                        type="number"
                        placeholder="Price"
                        className="border p-2 rounded"
                        value={form.price}
                        onChange={e => setForm({ ...form, price: Number(e.target.value) })}
                    />

                    <input
                        type="number"
                        placeholder="Quantity"
                        className="border p-2 rounded"
                        value={form.quantity}
                        onChange={e => setForm({ ...form, quantity: Number(e.target.value) })}
                    />
                </div>

                <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">
                    {editingId ? "Update" : "Add"}
                </button>
            </form>

            {/* PRODUCTS TABLE */}
            <table className="w-full bg-white shadow rounded">
                <thead className="bg-gray-200">
                <tr>
                    <th className="p-2">Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {products.map(p => (
                    <tr key={p._id} className="border-t text-center">
                        <td>{p.name}</td>
                        <td>{p.category}</td>
                        <td>{p.price}</td>
                        <td className={p.quantity < 10 ? "text-red-600 font-bold" : ""}>
                            {p.quantity}
                        </td>
                        <td className="space-x-2">
                            <button
                                onClick={() => handleEdit(p)}
                                className="bg-yellow-500 px-2 py-1 rounded text-white"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleDelete(p._id)}
                                className="bg-red-600 px-2 py-1 rounded text-white"
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {/* PAGINATION */}
            <div className="flex justify-center gap-4 mt-6">
                <button
                    disabled={page === 1}
                    onClick={() => setPage(p => p - 1)}
                    className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
                >
                    Prev
                </button>

                <span className="px-3 py-1">
                    Page {page} of {totalPages}
                </span>

                <button
                    disabled={page === totalPages}
                    onClick={() => setPage(p => p + 1)}
                    className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
                >
                    Next
                </button>
            </div>

        </div>
    );
}

function Card({ title, value, color }) {
    return (
        <div className={`${color} p-4 shadow rounded text-white`}>
            <h3 className="text-sm opacity-80">{title}</h3>
            <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
    );
}
