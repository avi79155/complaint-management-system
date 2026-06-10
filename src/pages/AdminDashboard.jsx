import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";

function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = () => {
    const storedComplaints =
      JSON.parse(localStorage.getItem("complaints")) || [];

    setComplaints(storedComplaints);
  };

  const updateStatus = (id, newStatus) => {
    const updatedComplaints = complaints.map((complaint) =>
      complaint.id === id
        ? { ...complaint, status: newStatus }
        : complaint
    );

    setComplaints(updatedComplaints);

    localStorage.setItem(
      "complaints",
      JSON.stringify(updatedComplaints)
    );
  };

  const deleteComplaint = (id) => {
    const filteredComplaints = complaints.filter(
      (complaint) => complaint.id !== id
    );

    setComplaints(filteredComplaints);

    localStorage.setItem(
      "complaints",
      JSON.stringify(filteredComplaints)
    );
  };

  // Statistics
  const totalComplaints = complaints.length;

  const pendingComplaints = complaints.filter(
    (c) => c.status === "Pending"
  ).length;

  const resolvedComplaints = complaints.filter(
    (c) => c.status === "Resolved"
  ).length;

  const highPriorityComplaints = complaints.filter(
    (c) => c.priority === "High"
  ).length;

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Admin Dashboard</h2>

      {/* Dashboard Cards */}
      <div className="row mb-4">
        <div className="col-md-3 mb-3">
          <DashboardCard
            title="Total Complaints"
            count={totalComplaints}
          />
        </div>

        <div className="col-md-3 mb-3">
          <DashboardCard
            title="Pending"
            count={pendingComplaints}
          />
        </div>

        <div className="col-md-3 mb-3">
          <DashboardCard
            title="Resolved"
            count={resolvedComplaints}
          />
        </div>

        <div className="col-md-3 mb-3">
          <DashboardCard
            title="High Priority"
            count={highPriorityComplaints}
          />
        </div>
      </div>

      {/* Complaints Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {complaints.length > 0 ? (
              complaints.map((complaint) => (
                <tr key={complaint.id}>
                  <td>{complaint.title}</td>
                  <td>{complaint.category}</td>
                  <td>{complaint.priority}</td>

                  <td>
                    <span
                      className={
                        complaint.status === "Resolved"
                          ? "badge bg-success"
                          : complaint.status === "In Progress"
                          ? "badge bg-primary"
                          : "badge bg-warning text-dark"
                      }
                    >
                      {complaint.status}
                    </span>
                  </td>

                  <td>
                    <select
                      className="form-select mb-2"
                      value={complaint.status}
                      onChange={(e) =>
                        updateStatus(
                          complaint.id,
                          e.target.value
                        )
                      }
                    >
                      <option value="Pending">
                        Pending
                      </option>
                      <option value="In Progress">
                        In Progress
                      </option>
                      <option value="Resolved">
                        Resolved
                      </option>
                    </select>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        deleteComplaint(complaint.id)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="text-center"
                >
                  No Complaints Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;