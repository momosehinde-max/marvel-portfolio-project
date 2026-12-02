
import style from './midul.module.css';

export function Top(){
  return(
    <>
        <p className={style.touch}>GET IN TOUCH</p>
      <div className={style.altop}>
        <p className={style.contact}>Contact Me</p>
        <p className={style.mind}> Have a project in mind or just want to say hello? Feel free to reach out. I'll be happy to respond.</p>
      </div>
    </>
  );
}