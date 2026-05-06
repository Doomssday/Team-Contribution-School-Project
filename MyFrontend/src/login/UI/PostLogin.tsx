import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './PostLogin.module.css';

export default function PostLogin() {
  const navigate = useNavigate();
  const auth = useAuth();
  const isAdmin = auth.user?.permissions === 'ADMIN';

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>You're logged in</h2>
        <p>This page confirms your login.{isAdmin && ' You can create a new user account.'}</p>
        <div className={styles.actions}>
          {isAdmin && <button className={styles.primary} onClick={() => navigate('/register')}>Create new user</button>}
          <button onClick={() => navigate('/home')}>Go to Home</button>
        </div>
      </div>
    </div>
  );
}
