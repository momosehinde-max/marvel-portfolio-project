 
 
 
 import styles from './center.module.css';

 export function Center() {
  return(
     <div className={styles.center}>
        <div className={styles.left}>
          <p className={styles.feste}>Hi, I'm</p>
          <p className={styles.second}>Marvelous</p>
          <p className={styles.three}>Omosehinde</p>
          <p className={styles.four}>Software Engineer</p>
          <p className={styles.five}>I build scalable, user-friendly web applications with React, Node.js, and other powerful technologies. I turn ideas into real solutions.</p>
          <div className={styles.dow}>
            <p className={styles.dtop}>My Work Speaks</p>
            <p className={styles.dbotom}>I create web applications that solve real problems and make life easier.</p>
          </div>
        </div>
        
        <div className={styles.right}>
         <img
            className={styles.img}
            src="/img/image.webp"
            alt="My profile picture"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
  )
 };
 
 