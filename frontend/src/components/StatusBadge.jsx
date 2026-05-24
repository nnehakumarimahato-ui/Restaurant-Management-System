function StatusBadge({ status }) {
  const color = {
    Pending: '#f7b731',
    Confirmed: '#1f9d55',
    Preparing: '#2366d6',
    Served: '#4b95f4',
    Completed: '#1f9d55',
    Cancelled: '#d64545',
  }[status] || '#6c757d';

  return (
    <span className="status-badge" style={{ backgroundColor: `${color}22`, color }}>
      {status}
    </span>
  );
}

export default StatusBadge;
