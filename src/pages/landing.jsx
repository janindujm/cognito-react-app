import { signInWithRedirect, signOut, getCurrentUser } from 'aws-amplify/auth';

async function loginAs(role) {
  try {
    await getCurrentUser();
    await signOut({ global: false }); // clear old session
  } catch {
    // no existing session, fine
  }

  // Set AFTER signOut so it doesn't get wiped
  sessionStorage.setItem('intended_role', role);
  await signInWithRedirect();
}

export default function Landing() {
  return (
    <div className="landing">
      <div className="card">
        <h1>Welcome</h1>
        <p>Select how you want to sign in</p>
        <div className="btn-group">
          <button className="btn btn-admin" onClick={() => loginAs('admin')}>
            🛡️ Login as Admin
          </button>
          <button className="btn btn-user" onClick={() => loginAs('user')}>
            👤 Login as User
          </button>
        </div>
      </div>
    </div>
  );
}