
import style from './midul.module.css'

export function Midul() {
  return (
    <div className={style.midul}>
      <div className={style.right}>
        <p className={style.about}>ABOUT ME</p>
        <p className={style.who}>Who I Am</p>
        <p className={style.intro}>
          I'm Marvelous Omosehinde, a passionate software engineer with a strong interest in building modern web applications. I enjoy turning ideas into real, usable products and I'm always eager to learn new technologies.
        </p>

        <p className={style.intro}>
          I have experience working with React, Node.js, Express, MongoDB and other tools in the web development ecosystem. I'm also open to new challenges and always looking for opportunities to grow and improve my skills.
        </p>

        <div className={style.mor}>
          <div className={style.card}>
            <p className={style.cad1}>1+</p>
            <p className={style.cad2}>Years Learning &amp; Building</p>
          </div>

          <div className={style.card}>
            <p className={style.cad1}>3+</p>
            <p className={style.cad2}>Completed Projects</p>
          </div>

          <div className={style.card}>
            <p className={style.cad1}>100%</p>
            <p className={style.cad2}>Focused on Growth</p>
          </div>
        </div>
      </div>

      <div className={style.left}>
         <img
            className={style.img}
            src="/img/image1.webp"
            alt="My profile picture"
            loading="lazy"
           />
      </div>
    </div>
  )
}
