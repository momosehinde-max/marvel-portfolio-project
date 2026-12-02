
import { NavLink } from 'react-router-dom';
import stile from './topconpo.module.css';


export function Tope() {


  
  return(
    
     <nav className={stile.tope}>
        <div className={stile.fest}>
          <img></img>
          <p>Marvelous</p>
        </div>

        <div className={stile.medul}>
          <NavLink to="/" end className={({ isActive }) => isActive ? `${stile.pagb} ${stile.active}` : stile.pagb}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? `${stile.pagb} ${stile.active}` : stile.pagb}>About</NavLink>
          <NavLink to="/skills" className={({ isActive }) => isActive ? `${stile.pagb} ${stile.active}` : stile.pagb}>Skills</NavLink>
          <NavLink to="/projects" className={({ isActive }) => isActive ? `${stile.pagb} ${stile.active}` : stile.pagb}>Projects</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? `${stile.pagb} ${stile.active}` : stile.pagb}>Contact</NavLink>
        </div>

        <div className={stile.last}>
         <p>marvel.dev</p>
        </div>
      </nav>
    
  );
}