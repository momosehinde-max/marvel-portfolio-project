
import stile from './homecad.module.css';

export function Card() {
  const speaks = [
    {
      imge: '/homepag/destop.jpeg',
      title: 'Web Development',
      description:'Modern, responsive web applications',
    },
    {
      imge:'/homepag/full.png',
      title: 'Full-Stack Development',
      description:'React, Node.js, Express, and MongoDB',
    },
    {
      imge: '/homepag/clean.jpeg',
      title: 'Clean Code',
      description:'Maintainable and scalable codebases',
    },
    {
      imge: '/homepag/.jpeg',
      title: 'Problem Solver',
      description:'Turning ideas into working solutions',
    },

  ];
 
   return(
    <div className={stile.botom}>
      {speaks.map((marv,index) => {
        return(
        <div className={stile.onea} key={index}>
            <img className={stile.imgb} src={marv.imge} />
            <p className={stile.cad1}>{marv.title}</p>
            <p className={stile.cad2}>{marv.description}</p>
          </div>
        );
     })}
    </div>
   );
}