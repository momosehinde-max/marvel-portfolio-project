
import style from  './second.module.css'

export function Second() {
 return(
   <div className={style.second}>
      <p className={style.tope} >Contact Information</p>

      <div className={style.dital}>
        <i className={`bi bi-envelope-paper-fill ${style.icon}`}></i>
        <div className={style.dital1}>
          <p className={style.name}>Email</p>
          <p className={style.name1}>omosehindemarvelous@gmail.com</p>
        </div>
     </div>
      <div className={style.dital}>
        <i className={`bi bi-telephone-fill ${style.icon}`}></i>
        <div className={style.dital1}>
          <p className={style.name}>Phone</p>
          <p className={style.name1}>09166701362</p>
        </div>
     </div>
      <div className={style.dital}>
        <i className={`bi bi-geo-alt-fill ${style.icon}`}></i>
        <div className={style.dital1}>
          <p className={style.name}>Location</p>
          <p className={style.name1}>Nigeria, Abuja</p>
        </div>
     </div>
      
   </div>
 );
};

export function Laste() {
  return (
    <>
    <p className={style.or}>OR</p>
     <div className={style.last}>
      <p className={style.namea}>CLICK HERE</p>
      <a className={style.first} href="https://wa.me/2349166701362" target="_blank" rel="noopener noreferrer">
        <i className={`bi bi-whatsapp ${style.icona}`}></i>
        <div>
         <p className={style.nameb}>WhatsApp</p>
         <p className={style.namec}>Chat on WhatsApp</p>
        </div>
      </a>
    </div>
    </>
   
  )
}
