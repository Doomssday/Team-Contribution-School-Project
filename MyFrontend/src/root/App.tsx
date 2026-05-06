import './App.css'
import Navbar from '../navbar/Navbar'
import Home from "../home/HomeLoggedOut/Home.tsx"
import Footer from "../footer/Footer"
// About and Contact pages removed
import Loginpage from "../login/UI/Loginpage"
import NotLoggedin from '../login/UI/NotLoggedin'
import AlreadyLoggedin from '../login/UI/AlreadyLoggedin'
import RegisterPage from "../register/UI/RegisterPage"
// Logged-in specific pages removed
import NotFound from './NotFound'
import PostLogin from '../login/UI/PostLogin'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.tsx';
// Calendar and texting features removed



function App() {
  const { loggedIn: loggedin, user } = useAuth();
  return (
    <Router>
      <div className='footerfix'>
        <Navbar />
        <div className="page-content">
          <Routes>
          {/*always available*/}

          {/*Home (logged-out) - kept as the normal home page*/}
          <Route path="/" element={<Home/>}/>
          <Route path="/home" element={<Home/>}/>
          <Route path="/login" element={!loggedin?<Loginpage/>:<AlreadyLoggedin/>}/>

          {/*only available when logged in as admin (permission-based)*/}
          <Route path="/register" element={user?.permissions === "ADMIN" ? <RegisterPage/> : <NotLoggedin/>}/>
          <Route path="/post-login" element={<PostLogin/>} />
          
          {/*Calendar, events and texting routes removed along with their components*/}

          {/*Not Found*/}
          <Route path="*" element={<NotFound/>}/>
          </Routes>
        </div>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
