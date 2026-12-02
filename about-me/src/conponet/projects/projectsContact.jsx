import { Link } from 'react-router-dom';
import sharedStyles from '../../projects.module.css';
import styles from './projectsContact.module.css';

export function ProjectsContact() {
  return (
    <section className={styles.contact}>
      <div>
        <p className={sharedStyles.eyebrow}>HAVE AN IDEA?</p>
        <h2>Let’s make something great.</h2>
      </div>
      <Link className={styles.contactLink} to="/contact">
        Get in touch <span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
}
