import { useState } from "react";

function AddComplaint() {
  const [complaint, setComplaint] = useState({
    title: "",
    category: "",
    priority: "",
    description: "",
  });

  const handleChange = (e) => {
    setComplaint({
      ...complaint,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newComplaint = {
      id: Date.now(),
      ...complaint,
      status: "Pending",
      date: new Date().toLocaleDateString(),
    };

    const existingComplaints =
      JSON.parse(localStorage.getItem("complaints")) || [];

    existingComplaints.push(newComplaint);

    localStorage.setItem(
      "complaints",
      JSON.stringify(existingComplaints)
    );

    alert("Complaint Added Successfully!");

    setComplaint({
      title: "",
      category: "",
      priority: "",
      description: "",
    });
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4">
          Raise Complaint
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Complaint Title</label>
            <input
              type="text"
              name="title"
              className="form-control"
              value={complaint.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>Category</label>
            <select
              name="category"
              className="form-control"
              value={complaint.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="Electrical">
                Electrical
              </option>
              <option value="Water">
                Water
              </option>
              <option value="Internet">
                Internet
              </option>
              <option value="Maintenance">
                Maintenance
              </option>
            </select>
          </div>

          <div className="mb-3">
            <label>Priority</label>
            <select
              name="priority"
              className="form-control"
              value={complaint.priority}
              onChange={handleChange}
              required
            >
              <option value="">Select Priority</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="mb-3">
            <label>Description</label>
            <textarea
              name="description"
              rows="4"
              className="form-control"
              value={complaint.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button className="btn btn-danger w-100">
            Submit Complaint
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddComplaint;