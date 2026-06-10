function ComplaintCard({ complaint }) {
  return (
    <div className="card shadow h-100">
      <div className="card-body">
        <h5>{complaint.title}</h5>

        <p>
          <strong>Category:</strong>
          {complaint.category}
        </p>

        <p>
          <strong>Priority:</strong>
          {complaint.priority}
        </p>

        <p>
          <strong>Status:</strong>
          {complaint.status}
        </p>

        <p>
          <strong>Date:</strong>
          {complaint.date}
        </p>

        <p>{complaint.description}</p>
      </div>
    </div>
  );
}

export default ComplaintCard;