import { useLocation } from "react-router-dom"

import staiy from './mesag.module.css';
export function Mesag(){
  const name = useLocation();
  const marv = name.state?.id;
  const mesag = name.state?.mesag;
  
  return(
    <>
    <p className={staiy.top}>Message from <span>{marv}</span></p>
    <div>
      <div className={staiy.mesag}>
        <span className={staiy.mesa}>Message: </span>
        {mesag}
        </div>
    </div>
    </>
  )
}