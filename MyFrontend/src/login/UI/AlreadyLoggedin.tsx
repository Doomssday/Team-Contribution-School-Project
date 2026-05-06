import style from "../../root/ErrorPage.module.css"
function AlreadyLoggedin()
{
    return(
        <>
        <div>
            <h1 className={style.errorTitle}>ERROR 403</h1>
            <p className={style.errorInfo}>To login again you need to be logged out!</p>
        </div>
        </>
    );
}
export default AlreadyLoggedin;