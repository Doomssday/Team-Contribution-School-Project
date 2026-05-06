import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useRegisterLogic } from "../LOGIC/useRegisterLogic";
import { useAuth } from "../../context/AuthContext";
import styles from "./RegisterPage.module.css";
import Button from "../../components/Button";

export const RegisterPage: React.FC = () => {
  const auth = useAuth();
  const navigate = useNavigate();
  
  const {
    // State
    name,
    email,
    password,
    role,
    permissions,
    birthdate,
    message,
    messageType,
    loading,
    hasStoredToken,
    // Setters
    setName,
    setEmail,
    setPassword,
    setRole,
    setPermissions,
    setBirthdate,
    // Functions
    handleSubmit,
  } = useRegisterLogic();

  if (!hasStoredToken) return <Navigate to="/login" />;
  if (!auth.loggedIn) return null;
  if (auth.user?.permissions !== "ADMIN") return <Navigate to="/unauthorized" />;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Register New User</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formRow}>
          <div className={styles.formField}>
            <label htmlFor="name" className={styles.label}>Name</label>
            <input 
              id="name" 
              className={styles.input}
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
              placeholder="Full name" 
            />
          </div>

          <div className={styles.formField}>
            <label htmlFor="email" className={styles.label}>Email</label>
            <input 
              id="email" 
              type="email" 
              className={styles.input}
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              placeholder="name@example.com" 
            />
          </div>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formField}>
            <label htmlFor="password" className={styles.label}>Password</label>
            <input 
              id="password" 
              type="password" 
              className={styles.input}
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="Enter a secure password" 
            />
          </div>

          <div className={styles.formField}>
            <label htmlFor="birthdate" className={styles.label}>Birthdate</label>
            <input 
              id="birthdate" 
              type="date" 
              className={styles.input}
              value={birthdate} 
              onChange={(e) => setBirthdate(e.target.value)} 
            />
          </div>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formField}>
            <label htmlFor="permissions" className={styles.label}>Permissions</label>
            <select 
              id="permissions" 
              className={styles.select}
              value={permissions} 
              onChange={(e) => setPermissions(e.target.value)}
            >
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </div>

          <div className={styles.formField}>
            <label htmlFor="role" className={styles.label}>Role</label>
            <input 
              id="role" 
              className={styles.input}
              value={role} 
              onChange={(e) => setRole(e.target.value)} 
              placeholder="e.g. Worker, Manager, Contractor" 
            />
          </div>
        </div>

        <div className={styles.actions}>
          <Button
            label={loading ? "Creating..." : "Create User"}
            variant="normal"
            type="submit" 
            disabled={loading}
          />
          <Button
            label="Cancel"
            variant="normal"
            type="button" 
            onClick={() => navigate(-1)}
          />
        </div>

        {message && (
          <div className={`${styles.message} ${messageType === 'success' ? styles.success : styles.error}`}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
};

export default RegisterPage;
