import React, { useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    price: "",
    description: "",
  });

  const [showModal, setShowModal] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.author || !form.price || !form.description) {
      alert("Please fill all fields");
      return;
    }

    setSubmittedData(form); // Save submitted data
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 600, margin: "auto" }}>
      <button onClick={() => setShowModal(true)} style={{ padding: "10px 20px", fontSize: 16 }}>
        Add User
      </button>

      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
          onClick={() => setShowModal(false)} // close on backdrop click
        >
          <div
            style={{
              backgroundColor: "white",
              padding: 20,
              borderRadius: 8,
              width: "90%",
              maxWidth: 500,
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()} // prevent closing modal on content click
          >
            <h2>Enter Book Details</h2>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <input
                name="title"
                placeholder="Title"
                value={form.title}
                onChange={handleChange}
                required
                style={{ padding: 8, fontSize: 16 }}
              />
              <input
                name="author"
                placeholder="Author"
                value={form.author}
                onChange={handleChange}
                required
                style={{ padding: 8, fontSize: 16 }}
              />
              <input
                name="price"
                type="number"
                step="0.01"
                placeholder="Price"
                value={form.price}
                onChange={handleChange}
                required
                style={{ padding: 8, fontSize: 16 }}
              />
              <textarea
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
                required
                rows={3}
                style={{ padding: 8, fontSize: 16 }}
              />

              <button type="submit" style={{ padding: "10px", fontSize: 16 }}>
                Submit
              </button>
            </form>

            {/* Show submitted data inside modal */}
            {submittedData && (
              <div style={{ marginTop: 20, backgroundColor: "#f1f1f1", padding: 15, borderRadius: 6 }}>
                <h3>Submitted Book Details:</h3>
                <p><strong>Title:</strong> {submittedData.title}</p>
                <p><strong>Author:</strong> {submittedData.author}</p>
                <p><strong>Price:</strong> ${parseFloat(submittedData.price).toFixed(2)}</p>
                <p><strong>Description:</strong> {submittedData.description}</p>
              </div>
            )}

            <button
              onClick={() => {
                setShowModal(false);
                setForm({ title: "", author: "", price: "", description: "" });
                setSubmittedData(null);
              }}
              style={{ position: "absolute", top: 10, right: 10, background: "none", border: "none", fontSize: 20, cursor: "pointer" }}
              aria-label="Close modal"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
