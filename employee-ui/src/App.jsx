import { useEffect, useState } from "react";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "./api";
import "./App.css";

const emptyForm = {
  name: "",
  email: "",
  department: "",
  designation: "",
  salary: "",
  joinDate: "",
};

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    try {
      setLoading(true);
      setEmployees(await getEmployees());
      setError("");
    } catch {
      setError("Could not load employees. Is the API running?");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = { ...form, salary: Number(form.salary) };
    try {
      if (editingId) {
        await updateEmployee(editingId, { ...payload, id: editingId });
      } else {
        await createEmployee(payload);
      }
      setForm(emptyForm);
      setEditingId(null);
      setError("");
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(emp) {
    setEditingId(emp.id);
    setForm({
      name: emp.name,
      email: emp.email,
      department: emp.department,
      designation: emp.designation,
      salary: emp.salary,
      joinDate: emp.joinDate,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this employee?")) return;
    try {
      await deleteEmployee(id);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  const visible = employees.filter((e) =>
    `${e.name} ${e.department}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Employee Management</h1>

      {error && <div className="error">{error}</div>}

      <form className="form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit Employee" : "Add Employee"}</h2>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required maxLength={100} />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required maxLength={150} />
        <input name="department" placeholder="Department" value={form.department} onChange={handleChange} required maxLength={100} />
        <input name="designation" placeholder="Designation" value={form.designation} onChange={handleChange} required maxLength={100} />
        <input name="salary" type="number" step="0.01" min="0.01" placeholder="Salary" value={form.salary} onChange={handleChange} required />
        <input name="joinDate" type="date" value={form.joinDate} onChange={handleChange} required />
        <div className="buttons">
          <button type="submit">{editingId ? "Update" : "Add"}</button>
          {editingId && (
            <button type="button" className="secondary" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <input
        className="search"
        placeholder="Search by name or department"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p>Loading...</p>
      ) : visible.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Salary</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department}</td>
                  <td>{emp.designation}</td>
                  <td>{Number(emp.salary).toLocaleString()}</td>
                  <td>{emp.joinDate}</td>
                  <td>
                    <button onClick={() => startEdit(emp)}>Edit</button>
                    <button className="danger" onClick={() => handleDelete(emp.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}