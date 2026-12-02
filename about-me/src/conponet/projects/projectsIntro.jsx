import sharedStyles from '../../projects.module.css';
import styles from './projectsIntro.module.css';

export function ProjectsIntro({
  categories,
  activeCategory,
  projectCount,
  onCategoryChange,
}) {
  return (
    <section className={styles.intro}>
      <p className={sharedStyles.eyebrow}>A LITTLE OF WHAT I DO</p>
      <h1 className={styles.title}>
        Selected <span>projects.</span>
      </h1>
      <p className={styles.description}>
        A collection of ideas built with curiosity, care, and a love for making
        things for the web.
      </p>
      <div className={styles.introFooter}>
        <span className={styles.projectCount}>
          <span className={styles.countDot} />
          {String(projectCount).padStart(2, '0')} projects
        </span>
        <div className={styles.filters} aria-label="Filter projects">
          {categories.map((category) => (
            <button
              className={`${styles.filter} ${
                activeCategory === category ? styles.activeFilter : ''
              }`}
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
