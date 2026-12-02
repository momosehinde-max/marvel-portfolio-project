import { useState } from 'react';
import { Tope } from './conponet/topconpo';
import { ProjectsIntro } from './conponet/projects/projectsIntro';
import { ProjectsGrid } from './conponet/projects/projectsGrid';
import { ProjectsContact } from './conponet/projects/projectsContact';
import styles from './projects.module.css';

const projects = [
  {
    number: '01',
    title: 'Developer Portfolio',
    description:
      'A personal space to introduce my work, share the tools I use, and make it easy to get in touch.',
    category: 'Frontend',
    technologies: ['React', 'CSS', 'JavaScript'],
    visual: 'portfolio',
    label: 'PERSONAL WEBSITE',
  },
  {
    number: '02',
    title: 'Full-stack Web App',
    description:
      'A practical web app concept that brings a responsive interface together with a Node.js and MongoDB backend.',
    category: 'Full-stack',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'MySQL'],
    visual: 'dashboard',
    label: 'FULL-STACK DEVELOPMENT',
  },
  {
    number: '03',
    title: 'Responsive Landing Page',
    description:
      'A clean, mobile-friendly page focused on clear content, thoughtful layout, and a consistent visual style.',
    category: 'Frontend',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    visual: 'landing',
    label: 'WEB DESIGN',
  },
];

const categories = ['All projects', 'Frontend', 'Full-stack'];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All projects');
  const visibleProjects = projects.filter(
    (project) =>
      activeCategory === 'All projects' || project.category === activeCategory,
  );

  return (
    <>
      <Tope />
      <main className={styles.page}>
        <ProjectsIntro
          categories={categories}
          activeCategory={activeCategory}
          projectCount={visibleProjects.length}
          onCategoryChange={setActiveCategory}
        />
        <ProjectsGrid projects={visibleProjects} />
        <ProjectsContact />
      </main>
    </>
  );
}
