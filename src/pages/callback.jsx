import { useEffect, useState } from 'react';
import { getCurrentUser, fetchAuthSession } from 'aws-amplify/auth';
import { Hub } from 'aws-amplify/utils';
import AdminPage from './AdminPage';
import UserPage from './UserPage';
import AccessDenied from './AccessDenied';

export default function Callback() {
  const [status, setStatus] = useState('loading');
  const [username, setUsername] = useState('');

  useEffect(() => {
    let settled = false; // prevent double-resolution

    async function checkAccess() {
      if (settled) return;

      try {
        const intendedRole = sessionStorage.getItem('intended_role');
        console.log('checkAccess — intendedRole:', intendedRole);

        const user = await getCurrentUser();
        const session = await fetchAuthSession();
        const groups = session.tokens?.idToken?.payload['cognito:groups'] || [];

        console.log('user:', user.username, '| groups:', groups, '| role:', intendedRole);

        settled = true;
        sessionStorage.removeItem('intended_role');
        setUsername(user.username);

        const ADMIN_GROUP = 'admin';
        const USER_GROUP = 'user';

        if (intendedRole === 'admin' && groups.includes(ADMIN_GROUP)) {
          setStatus('admin');
        } else if (intendedRole === 'user' && groups.includes(USER_GROUP)) {
          setStatus('user');
        } else {
          console.warn('Group mismatch. role:', intendedRole, 'groups:', groups);
          setStatus('denied');
        }
      } catch (err) {
        console.log('Not ready yet:', err.name);
        // not settled — polling will retry
      }
    }

    // 1. Hub listener (fires if token exchange happens after mount)
    const unsubscribe = Hub.listen('auth', ({ payload }) => {
      console.log('Hub event:', payload.event);
      if (payload.event === 'signInWithRedirect') checkAccess();
      if (payload.event === 'signInWithRedirect_failure') {
        settled = true;
        setStatus('denied');
      }
    });

    // 2. Poll every 800ms — handles case where Hub fires before mount
    //    (token already exchanged by the time component loads)
    let attempts = 0;
    const poll = setInterval(async () => {
      attempts++;
      console.log('Poll attempt', attempts);
      await checkAccess();
      if (settled || attempts >= 20) {
        clearInterval(poll);
        if (!settled) {
          console.error('Timed out waiting for auth');
          setStatus('denied');
        }
      }
    }, 800);

    return () => {
      unsubscribe();
      clearInterval(poll);
    };
  }, []);

  if (status === 'loading') {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p>Verifying your access...</p>
      </div>
    );
  }

  if (status === 'admin') return <AdminPage username={username} />;
  if (status === 'user') return <UserPage username={username} />;
  return <AccessDenied />;
}