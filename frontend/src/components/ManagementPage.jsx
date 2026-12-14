import { useEffect, useState, useCallback } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";
import api from "../services/api";

export default function ManagementPage({
  title,
  subtitle,
  resource,
  fields,
  singular,
  needsClient = false,
}) {
  const getEmptyForm = () =>
    Object.fromEntries(
      fields.map((field) => [
        field.name,
        field.defaultValue ?? "",
      ])
    );

  const [records, setRecords] = useState([]);
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState(getEmptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");

  // Fetch records
  const fetchData = useCallback((signal) => {
    return Promise.all([
      api.get(`/${resource}`, { signal }),
      needsClient
        ? api.get("/clients", { signal })
        : Promise.resolve({ data: [] }),
    ])
      .then(([recordsResponse, clientsResponse]) => {
        if (signal?.aborted) return;

        setRecords(recordsResponse.data);
        setClients(clientsResponse.data);
      })
      .catch((err) => {
        if (signal?.aborted) return;

        setError(
          err.response?.data?.message || "Failed to load data"
        );
      })
      .finally(() => {
        if (!signal?.aborted) {
          setLoading(false);
        }
      });
  }, [resource, needsClient]);

  useEffect(() => {
    const controller = new AbortController();

    fetchData(controller.signal);

    return () => controller.abort();
  }, [fetchData]);

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Open add form
  const handleAdd = () => {
    setForm(getEmptyForm());
    setEditingId(null);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // Open edit form
  const handleEdit = (record) => {
    const values = {};

    fields.forEach((field) => {
      values[field.name] =
        field.name === "client"
          ? record.client?._id || record.client || ""
          : record[field.name] ?? "";
    });

    setForm(values);
    setEditingId(record._id);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // Close form
  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(getEmptyForm());
    setError("");
  };

  // Create or update
  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const payload = { ...form };

      fields.forEach((field) => {
        if (field.type === "number") {
          payload[field.name] =
            payload[field.name] === ""
              ? null
              : Number(payload[field.name]);
        }
      });

      if (editingId) {
        await api.put(`/${resource}/${editingId}`, payload);
        setSuccess(`${singular} updated successfully.`);
      } else {
        await api.post(`/${resource}`, payload);
        setSuccess(`${singular} added successfully.`);
      }

      setShowForm(false);
      setEditingId(null);
      setForm(getEmptyForm());

      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to save record"
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete record
  const handleDelete = async (id) => {
    const message =
      resource === "clients"
        ? "Delete this client and all associated keywords and tasks?"
        : `Delete this ${singular.toLowerCase()}?`;

    if (!window.confirm(message)) return;

    setError("");
    setSuccess("");
    setSaving(true);

    try {
      await api.delete(`/${resource}/${id}`);

      if (editingId === id) {
        handleCancel();
      }

      setSuccess(`${singular} deleted successfully.`);
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete record"
      );
    } finally {
      setSaving(false);
    }
  };

  // Display formatted values
  const renderValue = (record, field) => {
    const value = record[field.name];

    if (field.name === "client") {
      return value?.companyName || value?.name || "Unknown";
    }

    if (field.name === "status") {
      const colors = {
        Pending: "warning",
        "In Progress": "primary",
        Completed: "success",
      };

      return (
        <span className={`badge text-bg-${colors[value] || "secondary"}`}>
          {value}
        </span>
      );
    }

    if (field.name === "websiteUrl") {
      return (
        <a href={value} target="_blank" rel="noopener noreferrer">
          {value}
        </a>
      );
    }

    if (field.name === "ranking") {
      return value == null ? "Not ranked" : `#${value}`;
    }

    return value || "—";
  };

  // Search records
  const filteredRecords = records.filter((record) =>
    fields.some((field) => {
      const value = record[field.name];

      const text =
        field.name === "client"
          ? `${value?.name || ""} ${value?.companyName || ""}`
          : String(value ?? "");

      return text.toLowerCase().includes(search.toLowerCase());
    })
  );

  return (
    <>
      <div className="page-heading management-heading">
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={handleAdd}
          disabled={saving || loading}
        >
          <FiPlus /> Add {singular}
        </button>
      </div>

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {success && (
        <div className="alert alert-success">{success}</div>
      )}

      {showForm && (
        <div className="content-card mb-4">
          <h4 className="mb-4">
            {editingId ? "Edit" : "Add"} {singular}
          </h4>

          {needsClient && clients.length === 0 && (
            <div className="alert alert-warning">
              Please create a client first.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              {fields.map((field) => (
                <div
                  className={
                    field.type === "textarea"
                      ? "col-12"
                      : "col-12 col-md-6"
                  }
                  key={field.name}
                >
                  <label
                    htmlFor={field.name}
                    className="form-label"
                  >
                    {field.label}
                    {field.required && (
                      <span className="text-danger"> *</span>
                    )}
                  </label>

                  {field.type === "select" ? (
                    <select
                      id={field.name}
                      name={field.name}
                      className="form-select"
                      value={form[field.name]}
                      onChange={handleChange}
                      required={field.required}
                    >
                      <option value="">Select {field.label}</option>

                      {(field.name === "client"
                        ? clients.map((client) => ({
                            value: client._id,
                            label: `${client.companyName} (${client.name})`,
                          }))
                        : field.options
                      ).map((option) => (
                        <option
                          key={option.value}
                          value={option.value}
                        >
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "textarea" ? (
                    <textarea
                      id={field.name}
                      name={field.name}
                      className="form-control"
                      rows={3}
                      value={form[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required={field.required}
                    />
                  ) : (
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type || "text"}
                      className="form-control"
                      value={form[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required={field.required}
                      min={field.min}
                      step={field.type === "number" ? 1 : undefined}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="d-flex gap-2 mt-4">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving || (needsClient && clients.length === 0)}
              >
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Save Changes"
                  : `Add ${singular}`}
              </button>

              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={handleCancel}
                disabled={saving}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="content-card">
        <div className="table-toolbar">
          <h4 className="mb-0">
            All {title} ({records.length})
          </h4>

          <div className="search-box">
            <FiSearch />
            <input
              type="search"
              placeholder="Search records..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search records"
            />
          </div>
        </div>

        {loading ? (
          <p className="text-muted">Loading records...</p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle management-table">
              <thead>
                <tr>
                  {fields.map((field) => (
                    <th key={field.name}>{field.label}</th>
                  ))}
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td
                      colSpan={fields.length + 1}
                      className="text-center text-muted py-5"
                    >
                      No records found.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((record) => (
                    <tr key={record._id}>
                      {fields.map((field) => (
                        <td key={field.name}>
                          {renderValue(record, field)}
                        </td>
                      ))}

                      <td>
                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEdit(record)}
                            disabled={saving}
                            aria-label={`Edit ${singular}`}
                            title="Edit"
                          >
                            <FiEdit2 />
                          </button>

                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(record._id)}
                            disabled={saving}
                            aria-label={`Delete ${singular}`}
                            title="Delete"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}