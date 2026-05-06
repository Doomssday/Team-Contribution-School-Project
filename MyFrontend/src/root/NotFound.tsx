import style from "./ErrorPage.module.css"
function NotFound()
{
    return(
        <>
        <div>
            <h1 className={style.errorTitle}>ERROR 404</h1>
            <p className={style.errorInfo}>Page not found!</p>
        </div>
        </>
    );
}
export default NotFound;