import styles from './Home.module.css';
export default function Home() {

  return (
    <>
    <div className={`container ${styles.homePageOffset}`}>
      <div  className="row">
        <div className="col-12 col-md-6 col-lg-6">
          <div className={styles.homeflex + ' ' + styles['react-logo-background']}> 
            <div className={`${styles.titlename} ${styles.slideInLeft}`}>Calendify</div>
            <div className={`${styles.titletext} ${styles.slideInRight}`}>
              <p>Welcome to Calendify, your ultimate scheduling solution. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula.</p>
              <p>Our platform helps you manage your time efficiently with intuitive tools and seamless integration. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor.</p>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-lg-6">
          <div className={styles.headlineblock}>
            <h3>About Calendify</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
          </div>
          <div className={styles.headlineblock}>
            <h3>Our Features</h3>
            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.</p>
          </div>
          <div className={styles.headlineblock}>
            <h3>Get Started</h3>
            <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.</p>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}