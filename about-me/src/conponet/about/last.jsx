import style from './last.module.css'

export function Last() {
  return (
    <div className={style.last}>
      <div className={style.expe}>
        <div className={style.line}>
          <div className={style.dot} />
          <div className={style.dot} />
          <div className={style.dot} />
          <div className={style.dot} />
        </div>
        <div className={style.expea}>
          <p><span className={style.date}>2022 – Present</span> Learning and building projects in web development.</p>
          <p><span className={style.date}>2023</span> Started working with React, Node.js and MongoDB.</p>
          <p><span className={style.date}>2024</span> Building real-world projects and improving my skills.</p>
          <p><span className={style.date}>Future</span> Working as a professional software engineer and creating bigger solutions.</p>
        </div>
      </div>
      <div className={style.expe}>
        <div className={style.abouta}>
          <h2 className={style.helder}>What I'm Passionate About</h2>
          <div className={style.aboutb}><img src="about-icon/destop.jpeg" className={style.imge} />Building amazing web applications</div>
          <div className={style.aboutb}><img src="about-icon/growing.jpeg" className={style.imge} />Learning new technologies</div>
          <div className={style.aboutb}><img src="about-icon/len.jpeg" className={style.imge} />Solving real-world problems</div>
          <div className={style.aboutb}><img src="about-icon/solv.jpeg" className={style.imge} />Growing in my career</div>
        </div>
      </div>
    </div>
  )
}
