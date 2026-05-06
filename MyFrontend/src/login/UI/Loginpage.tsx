import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import Button from "../../components/Button";
import styles from "./Loginpage.module.css";
import { useLoginLogic } from "../LOGIC/useLoginLogic";
import { getAuthState } from "../LOGIC/authUtils";
import { getRandomLoginImage } from "../LOGIC/imageUtils";
import { useAuth } from "../../context/AuthContext";

const Loginpage: React.FC = () => {
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const auth = useAuth();

  // Image rotation for login page - shows a random image on each load
  useEffect(() => {
    setImgSrc(getRandomLoginImage());
  }, []);

  // Handle authentication state - check if user is already logged in or waiting for auth
  const { shouldRedirect, shouldWaitForAuth: shouldWait } = getAuthState(auth.loggedIn);
  if (shouldRedirect) return <Navigate to="/home" />;
  if (shouldWait) return null;

  const {
    email,
    setEmail,
    password,
    setPassword,
    remember,
    setRemember,
    error,
    loading,
    showPassword,
    setShowPassword,
    handleSubmit
  } = useLoginLogic();

  return (
    <div className={`container my-5 ${styles.loginContainer}`}>
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          {imgSrc && <img src={imgSrc} alt="Random" className={styles.image} />}
        </div>

        <div className={`col-md-6 align-self-start ${styles.formCol}`}>
          <h1 className={styles.heading}>Turn <span className={styles.highlight}>today's</span> connections into tomorrow's <span className={styles.highlight}>opportunities.</span></h1>

          <form onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>E-mail</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password" className={styles.label}>Password</label>

              <div className={styles.passwordInputContainer}>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="Enter your password"
                  className={styles.input}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <span
                  onClick={() => setShowPassword(!showPassword)}
                  className={styles.eyeIcon}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </span>
              </div>
            </div>

            <div className={styles.checkboxContainer}>
              <input
                type="checkbox"
                id="remember"
                className={styles.checkbox}
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <label htmlFor="remember">Keep me in mind for my future login.</label>
            </div>

            <div className={styles.buttonContainer}>
              <Button
                label={loading ? "Logging in..." : "Login"}
                type="submit"
                variant="normal"
                disabled={loading}
              />
              <Button label="Forgot Password?" type="button" variant='normal' />
            </div>
          </form>

          {error && <div className={styles.errorMessage}>{error}</div>}
        </div>
      </div>
    </div>
  );
};

export default Loginpage;
