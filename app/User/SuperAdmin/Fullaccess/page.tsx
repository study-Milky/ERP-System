"use client";

import { useState, useEffect } from "react";

/* Record Type */
interface RecordItem {
  id: number;
  title: string;
  description: string;
}

export default function FullAccessPage() {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [records, setRecords] = useState<RecordItem[]>([]);
  const [editId, setEditId] = useState<number | null>(null);

  // Load from localStorage (Safe)
  useEffect(() => {
    const saved = localStorage.getItem("fullAccessData");
    if (saved) {
      setRecords(JSON.parse(saved));
    } else {
      setRecords([]);
    }
  }, []);

  // Save to localStorage
  const saveToLocal = (data: RecordItem[]) => {
    localStorage.setItem("fullAccessData", JSON.stringify(data));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editId !== null) {
      const updated = records.map((item) =>
        item.id === editId ? { ...item, title, description } : item
      );
      setRecords(updated);
      saveToLocal(updated);
      setEditId(null);
    } else {
      const newRecord: RecordItem = {
        id: Date.now(),
        title,
        description,
      };
      const updated = [...records, newRecord];
      setRecords(updated);
      saveToLocal(updated);
    }

    setTitle("");
    setDescription("");
  };

  const handleEdit = (item: RecordItem) => {
    setEditId(item.id);
    setTitle(item.title);
    setDescription(item.description);
  };

  const handleDelete = (id: number) => {
    const updated = records.filter((item) => item.id !== id);
    setRecords(updated);
    saveToLocal(updated);
  };

  return (
    <div className="full-page">
      {/* Header */}
      <div className="full-header">
        <h1>Full Access</h1>
        <p>View, Edit, Delete all data</p>
      </div>

      {/* Form */}
      <div className="full-card">
        <h2>{editId ? "Edit Record" : "Add New Record"}</h2>

        <form onSubmit={handleSubmit} className="full-form">
          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>

          <button type="submit">
            {editId ? "Update Data" : "Save Data"}
          </button>
        </form>
      </div>

      {/* Data List */}
      <div className="full-card">
        <h2>All Records</h2>

        {records.length === 0 ? (
          <p>No data found.</p>
        ) : (
          <table className="full-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.description}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(item)}>
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
