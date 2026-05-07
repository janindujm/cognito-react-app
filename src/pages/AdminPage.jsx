import { signOut } from 'aws-amplify/auth';

export default function AdminPage({ username }) {
  return (
    <div className="dashboard admin-dashboard">
      <header>
        <h1>🛡️ Admin Dashboard</h1>
        <button className="logout-btn" onClick={() => signOut()}>Sign Out</button>
      </header>
      <main>
        <p>Welcome, <strong>{username}</strong>. You have admin access.</p>
        <div className="panel">
          <h2>Admin Panel</h2>
          <p>Manage users, settings, and system configuration here.</p>
        </div>
      </main>
    </div>
  );
}