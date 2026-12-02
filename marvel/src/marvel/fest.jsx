
import {name} from './navigat';

import stiyl from './fest.module.css';

export function Marve(){
  return(
    <div className={stiyl.allpag}>
      <p className={stiyl.name}> 
        OMOSEHINDE MARVELOUS
      </p>
      <p className={stiyl.welcome}>Welcome to your page</p>
      <p className={stiyl.welcome}>View your messages</p>
      <p className={stiyl.welcome}>Click the button below</p>
      <button className={stiyl.button}
      onClick={name}
      >Continue</button>
      <p className={stiyl.marv}>MARVEL.DEV</p>
    </div>
  )
}