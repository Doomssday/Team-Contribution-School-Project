import style from "../../root/ErrorPage.module.css"
function NotLoggedin()
{
    return(
        <>
        <div>
            <h1 className={style.errorTitle}>ERROR 403</h1>
            <p className={style.errorInfo}>To view this page you need to be logged in</p>
        </div>
        
        </>
    );
}
export default NotLoggedin;