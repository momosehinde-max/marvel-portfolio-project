import styles from './projectsGrid.module.css';

function ProjectPreview({ project }) {
  return (
    <div
      className={`${styles.preview} ${styles[project.visual]}`}
      aria-hidden="true"
    >
      <div className={styles.previewBar}>
        <span />
        <span />
        <span />
        <span className={styles.previewAddress}>marvel.dev</span>
      </div>
      {project.visual === 'portfolio' && (
        <div className={styles.portfolioPreview}>
          <span className={styles.previewCaption}>HELLO, I’M</span>
          <strong>Marvelous<span>.</span></strong>
          <span className={styles.previewLine} />
          <span className={styles.previewSmallLine} />
          <span className={styles.previewButton}>LET’S TALK ↗</span>
        </div>
      )}
      {project.visual === 'dashboard' && (
        <div className={styles.dashboardPreview}>
          <div className={styles.dashSidebar}>
            <span className={styles.dashLogo}>M.</span>
            <span /><span /><span />
          </div>
          <div className={styles.dashContent}>
            <span className={styles.dashHeading} />
            <div className={styles.dashStats}>
              <span /><span /><span />
            </div>
            <div className={styles.dashChart}>
              <i /><i /><i /><i /><i /><i /><i />
            </div>
          </div>
        </div>
      )}
      {project.visual === 'landing' && (
        <div className={styles.landingPreview}>
          <span className={styles.landingNav} />
          <div className={styles.landingContent}>
            <span className={styles.landingTag}>A BETTER WAY</span>
            <strong>Make room<br />for good ideas.</strong>
            <span className={styles.landingLine} />
            <span className={styles.landingButton}>Explore ↗</span>
          </div>
          <span className={styles.landingOrb} />
        </div>
      )}
      <span className={styles.projectNumber}>{project.number}</span>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className={styles.card}>
      <ProjectPreview project={project} />
      <div className={styles.cardBody}>
        <p className={styles.cardLabel}>{project.label}</p>
        <h2 className={styles.cardTitle}>{project.title}</h2>
        <p className={styles.cardDescription}>{project.description}</p>
        <ul className={styles.technologies} aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function ProjectsGrid({ projects }) {
  return (
    <section className={styles.grid} aria-label="Projects">
      {projects.map((project) => (
        <ProjectCard key={project.number} project={project} />
      ))}
    </section>
  );
}
