import { Tope } from "./conponet/topconpo"
import { Midul } from "./conponet/about/midul"
import { Last } from "./conponet/about/last"

import style from './about.module.css'

export function About(){
  return( 
   <>
   <Tope />
    <Midul />
      <p className={style.journe}>My Journey</p>
    <Last />
   </>
  )
}