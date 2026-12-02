 import { delet } from './navigat';
 import { useNavigate } from "react-router-dom";
import stiyl from './home.module.css';
import { useState, useEffect } from 'react';
 import API_URL from './api';


 export function Name(){
    const navigrt = useNavigate();
    const [detal,stadetal] = useState([]);
    const [deleteError, setDeleteError] = useState('');

    useEffect (() =>{
       fetch(`${API_URL}/`)
       .then(marv => marv.json())
       .then(messag =>{
        stadetal(messag.messag);
        console.log(messag.messag)
       })   
       .catch( error => console.log(error));
    }, []);

    async function handleDelete(event, id) {
      event.stopPropagation();

      try {
        await delet(id);
        stadetal((messages) => messages.filter((message) => message.id !== id));
        setDeleteError('');
      } catch (error) {
        console.error(error);
        setDeleteError('Unable to delete this message. Please try again.');
      }
    }
   
  return(
    <div className={stiyl.body}>
    
      <p className={stiyl.namet}>Marvelous, here are your messages</p>
      {deleteError && <p role="alert">{deleteError}</p>}
      <div className={stiyl.home}>
        {detal.map((deta)=>(
          <div className={stiyl.dita} key={deta.id}>
           <div className={stiyl.dital}
           onClick={() => navigrt("/mesag",{state:{id:deta.name,mesag:deta.messages}})}
          >
          <p className={stiyl.name}>{deta.name}</p>

          <p className={stiyl.numb}>
            {deta.email}
          </p>
        </div>
         <span className={stiyl.span}>
         <button
           className={stiyl.trash1}
           type="button"
           aria-label={`Delete message from ${deta.name}`}
           onClick={(event) => handleDelete(event, deta.id)}
         >
           <i className={`bi bi-trash ${stiyl.trash}`} aria-hidden="true"></i>
         </button>
         </span>
          </div>
        ))}
      </div>
    </div>
  )
 }