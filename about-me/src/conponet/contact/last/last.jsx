

import { useEffect, useState } from 'react';
import { send } from '../contactinter/mesage.jsx';
import {Second,Laste} from './second.jsx';


import style from './last.module.css';

 export function Last(){
  const [formData, setFormData] = useState({ name: '', email: '', messages: '' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!status) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => setStatus(''), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [status]);

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('');

    try {
      await send(formData);
      setFormData({ name: '', email: '', messages: '' });
      setStatus('Message sent.');
    } catch (error) {
      setStatus('Unable to send your message. Please try again.');
      console.error(error);
    }
  }

  return(
    <div className={style.last}>

       <form className={style.first} onSubmit={handleSubmit}>
            <div className={style.dital}>
              <p className={style.name} >Name</p>
              <div className={style.input}>
                <i className={`bi bi-person ${style.marvelo}`} aria-hidden="true"></i>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                  className={style.input1}
                />
              </div>
            </div>
      
            <div className={style.dital}>
              <p className={style.name} >Email or phone</p>
              <div className={style.input}>
                <i className={`bi bi-envelope ${style.marvelo}`} aria-hidden="true"></i>
                <input
                  type="text"
                  placeholder="Enter your email or phone number"
                  value={formData.email}
                  onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                  className={style.input2}
                />
              </div>
            </div>
      
            <div className={style.dital}>
              <p className={style.name} >Message</p>
              <div className={style.input}>
                <i className={`bi bi-chat-dots-fill ${style.marvel}`} aria-hidden="true"></i>
                <textarea
                  placeholder="Message..."
                  className={style.input3}
                  value={formData.messages}
                  onChange={(event) => setFormData({ ...formData, messages: event.target.value })}
                />
              </div>
            </div>
      
            <div className={style.btn1}>
              <button className={style.btn} type="submit">
                <i className={`bi bi-send-fill ${style.btn2}`} aria-hidden="true"></i>
                Send Message
              </button>
            </div>
            <p className={style.status} role="status" aria-live="polite">{status}</p>
          </form>
        
     
     <div className={style.second}>
     <Second />
     <Laste />
     </div>
    </div>
  )
};