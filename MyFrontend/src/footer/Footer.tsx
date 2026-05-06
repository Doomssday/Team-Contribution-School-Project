import style from "./Footer.module.css";
import logo from "../assets/CompanyLogo.png";

export default function Footer() {
  return (
    <footer className={style.footer}>
      <div className={style.footerContent}>
        
        {/* Logo */}
        <div className="col-1 col-md-1 col-lg-1">
          <img src={logo} alt="logo" className={style.logo} />
        </div>

        {/* Navigation Links */}
        <div className={`col-9 col-md-9 col-lg-9 ${style.VBOX}`}>
        <nav className={style.footerLinks}>
          <div className={style.socialIcons}>
            <a href="https://github.com/Doomssday" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.9 3.17 9.06 7.57 10.53.55.1.75-.24.75-.53 0-.26-.01-1-.02-1.96-3.08.67-3.73-1.48-3.73-1.48-.5-1.26-1.22-1.6-1.22-1.6-.99-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.72.38-1.2.69-1.48-2.46-.28-5.05-1.23-5.05-5.48 0-1.21.43-2.2 1.13-2.98-.11-.28-.49-1.4.11-2.93 0 0 .92-.3 3.02 1.13a10.4 10.4 0 0 1 2.75-.37c.94 0 1.9.13 2.75.37 2.1-1.43 3.02-1.13 3.02-1.13.6 1.53.22 2.65.11 2.93.7.78 1.13 1.77 1.13 2.98 0 4.26-2.6 5.2-5.08 5.48.39.34.74 1.01.74 2.05 0 1.48-.01 2.67-.01 3.03 0 .29.2.64.76.53C19.08 20.8 22.25 16.64 22.25 11.75 22.25 5.48 17.27.5 12 .5z"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/richard-andrew-nextgen/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.603 0 4.268 2.372 4.268 5.455v6.286zM5.337 7.433a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.228.792 24 1.771 24h20.451C23.2 24 24 23.228 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
              </svg>
            </a>
          </div>
        </nav>
        <p className={style.footerRights}>© All rights reserved. Made with React by Richard.</p>
        </div>
      </div>

      
    </footer>
  );
}
