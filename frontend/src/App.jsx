import { useEffect, useState } from "react";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const emptyForm = {
  name: "",
  role: "",
  email: "",
  department: "",
  salary: ""
};

const fieldLabels = {
  name: "Name",
  role: "Role",
  email: "Email",
  department: "Department",
  salary: "Salary"
};

function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [validationErrors, setValidationErrors] = useState({});
  const totalSalary = employees.reduce((sum, employee) => sum + Number(employee.salary || 0), 0);
  const departmentCount = new Set(
    employees.map((employee) => employee.department).filter(Boolean)
  ).size;

  const fetchEmployees = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${apiUrl}/employees`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load employees");
      }

      setEmployees(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setValidationErrors({});
  };

  const validateForm = () => {
    const nextErrors = {};

    if (form.name.trim().length < 2) nextErrors.name = "Name must be at least 2 characters.";
    if (form.role.trim().length < 2) nextErrors.role = "Role must be at least 2 characters.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Enter a valid email address.";
    if (form.department.trim().length < 2) nextErrors.department = "Department must be at least 2 characters.";
    if (Number(form.salary) < 0 || form.salary === "") nextErrors.salary = "Salary must be 0 or more.";

    setValidationErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    clearMessages();

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(
        editingId ? `${apiUrl}/employees/${editingId}` : `${apiUrl}/employees`,
        {
          method: editingId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...form,
            salary: Number(form.salary)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        const message =
          data.errors?.join(" ") || data.message || "Unable to save employee.";
        throw new Error(message);
      }

      setSuccess(editingId ? "Employee updated." : "Employee added.");
      resetForm();
      fetchEmployees();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (employee) => {
    clearMessages();
    setValidationErrors({});
    setEditingId(employee._id);
    setForm({
      name: employee.name,
      role: employee.role,
      email: employee.email,
      department: employee.department,
      salary: String(employee.salary)
    });
  };

  const handleDelete = async (employeeId) => {
    clearMessages();

    try {
      const response = await fetch(`${apiUrl}/employees/${employeeId}`, {
        method: "DELETE"
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete employee.");
      }

      setSuccess("Employee deleted.");
      if (editingId === employeeId) {
        resetForm();
      }
      fetchEmployees();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero-copy-block">
          <p className="eyebrow">MERN Project</p>
          <h1>Employee Management System</h1>
          <p className="hero-copy">
            Track team members, job roles, departments, and salaries from one
            responsive dashboard.
          </p>
          <div className="hero-metrics">
            <div className="metric-pill">
              <strong>{departmentCount}</strong>
              <span>Departments</span>
            </div>
            <div className="metric-pill">
              <strong>${totalSalary.toLocaleString()}</strong>
              <span>Total payroll</span>
            </div>
          </div>
        </div>
        <div className="hero-card">
          <p className="hero-card__label">Active records</p>
          <span>{employees.length}</span>
          <p>Employees currently listed</p>
        </div>
      </header>

      <main className="grid">
        <section className="panel form-panel">
          <div className="section-heading">
            <h2>{editingId ? "Edit employee" : "Add employee"}</h2>
            {editingId ? (
              <button className="ghost-button" onClick={resetForm} type="button">
                Cancel edit
              </button>
            ) : null}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-intro">
              Add a new team member or update an existing record with role,
              contact, department, and salary details.
            </div>
            {Object.keys(fieldLabels).map((field) => (
              <label key={field} className="field">
                <span>{fieldLabels[field]}</span>
                <input
                  name={field}
                  type={field === "salary" ? "number" : field === "email" ? "email" : "text"}
                  value={form[field]}
                  onChange={handleChange}
                  min={field === "salary" ? "0" : undefined}
                  placeholder={`Enter ${fieldLabels[field].toLowerCase()}`}
                />
                {validationErrors[field] ? (
                  <small className="field-error">{validationErrors[field]}</small>
                ) : null}
              </label>
            ))}

            <button className="primary-button" disabled={submitting} type="submit">
              {submitting ? "Saving..." : editingId ? "Update Employee" : "Add Employee"}
            </button>
          </form>
        </section>

        <section className="panel list-panel">
          <div className="section-heading">
            <h2>Employee Directory</h2>
            <button className="ghost-button" onClick={fetchEmployees} type="button">
              Refresh
            </button>
          </div>

          {error ? <p className="banner error">{error}</p> : null}
          {success ? <p className="banner success">{success}</p> : null}

          {loading ? (
            <p className="state-message">Loading employees...</p>
          ) : employees.length === 0 ? (
            <p className="state-message">No employees yet. Add your first one.</p>
          ) : (
            <div className="card-list">
              {employees.map((employee) => (
                <article key={employee._id} className="employee-card">
                  <div className="employee-card__top">
                    <div>
                      <h3>{employee.name}</h3>
                      <p>{employee.role}</p>
                    </div>
                    <span className="salary-tag">
                      ${Number(employee.salary).toLocaleString()}
                    </span>
                  </div>
                  <dl className="employee-meta">
                    <div>
                      <dt>Email</dt>
                      <dd>{employee.email}</dd>
                    </div>
                    <div>
                      <dt>Department</dt>
                      <dd>{employee.department}</dd>
                    </div>
                  </dl>
                  <div className="card-actions">
                    <button className="ghost-button" onClick={() => startEdit(employee)} type="button">
                      Edit
                    </button>
                    <button
                      className="danger-button"
                      onClick={() => handleDelete(employee._id)}
                      type="button"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
