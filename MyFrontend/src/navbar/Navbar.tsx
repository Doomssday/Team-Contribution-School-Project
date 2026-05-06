// no top-level React import required with new JSX runtime
import { Link, useNavigate } from "react-router-dom";
import style from "./Navbar.module.css"
import logo from '../assets/CompanyLogo.png'
import Button from "../components/Button"
import { useAuth } from "../context/AuthContext.tsx";

export default function Navbar() {
  const navigate = useNavigate();
  const auth = useAuth();
  const isLogged = auth.loggedIn;

  // navigate to the login page
  const handleLogin = () => {
    navigate("/Login");
  };

  const handleLogout = () => {
    auth.logout();
    navigate("/");
  };

  return (
      <div className={style.navbox}>
        <div className={style.logo}>
           <img src={logo} alt="logo"></img>
        </div>
        <div className={style.links}>
          {!isLogged ? (
            <>
              <Link to="/home" className={style.Link}>Home</Link>
              <Button label="Login" variant="normal" onClick={handleLogin}/>
            </>
          ) : (
            <>
              <Link to="/home" className={style.Link}>Home</Link>
              {auth.user?.permissions === 'ADMIN' && (
                <Link to="/register" className={style.Link}>Register</Link>
              )}
              <Button label="Logout" variant="normal" onClick={handleLogout}/>
            </>
          )}
        </div>
      </div>
  );
}