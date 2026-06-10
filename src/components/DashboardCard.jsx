function DashboardCard({ title, count }) {
  return (
    <div className="card shadow-sm text-center">
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <h2 className="fw-bold">{count}</h2>
      </div>
    </div>
  );
}

export default DashboardCard;