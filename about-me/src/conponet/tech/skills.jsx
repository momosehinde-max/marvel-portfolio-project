
import styles from './skills.module.css';

export function Skills() {
  const skills = [
    {
      img: '/tech.im/react.jpeg',
      name:'React',
      description:'Building interactive user interfaces'
    },
    {
      img: '/tech.im/javas.jpeg',
      name:'JavaScript',
      description:'Adding logic and interactivity'
    },
    {
      img: '/tech.im/node.js.jpeg',
      name:'Node.js',
      description:'Backend development and APIs'
    },
    {
      img: '/tech.im/express.jpeg',
      name:'Express.js',
      description:'Building fast and reliable APIs'
    },
    {
      img: '/tech.im/mongo.jpeg',
      name:'MongoDB',
      description:'Database for storing data'
    },
    {
      img: '/tech.im/html.jpeg',
      name:'HTML5',
      description:'Structure of web pages'
    },
    {
      img: '/tech.im/css.jpeg',
      name:'CSS3',
      description:'Styling and responsive design'
    },
    {
      img: '/tech.im/git.jpeg',
      name:'Git & GitHub',
      description:'Version control and collaboration'
    },
    {
      img: '/tech.im/vs-code.jpeg',
      name:'VS Code',
      description:'Code editor'
    }
  ];

  return (
    <div className={styles.all}>
      {skills.map((skill) => (
        <div className={styles.cad} key={skill.name}>
          {skill.img && <img src={skill.img} alt={skill.name} className={styles.img} />}
          <p className={styles.one}>{skill.name}</p>
          <p className={styles.two}>{skill.description}</p>
        </div>
      ))}
    </div>
  );
}