export default function AccessDenied() {
  return (
    <div className="access-denied">
      <div className="card">
        <div className="denied-icon">🚫</div>
        <h1>Access Denied</h1>
        <p>You don't have permission to access this area.</p>
        <p className="sub">Your account may not belong to the required group, or you may have used the wrong login button.</p>
        <a href="/" className="btn btn-back">← Go Back</a>
      </div>
    </div>
  );
}