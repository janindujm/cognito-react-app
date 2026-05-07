import { signOut } from 'aws-amplify/auth';

export default function UserPage({ username }) {
  return (
    <div className="dashboard user-dashboard">
      <header>
        <h1>👤 User Dashboard</h1>
        <button className="logout-btn" onClick={() => signOut()}>Sign Out</button>
      </header>
      <main>
        <p>Welcome, <strong>{username}</strong>. You're logged in as a regular user.</p>
        <div className="panel">
          <h2>Your Space</h2>
          <p>View your profile, activity, and settings here.</p>
        </div>
      </main>
    </div>
  );
}