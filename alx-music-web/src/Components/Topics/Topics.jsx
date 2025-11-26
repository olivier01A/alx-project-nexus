import React, { useState } from 'react';
import "./Topics.css";
import {Frequencies, Daw, Mastering, Mixing, Mixingconsole,Musicc, Groupe} from '../../assets'

const Topics = () => {
 const [currentImage, setCurrentImage] = useState(Musicc);

  return <section id='topics' className='black'>
    <div className='wrapper'>
     <h2>What will you learn</h2>
     <div className='content-container'>
        <ul className='topics-list'>
          <li onMouseEnter={() => setCurrentImage(Musicc)}>
            What are frequencies
          </li>
           <li onMouseEnter={() => setCurrentImage(Daw)}>
            Using the Daw
          </li>
           <li onMouseEnter={() => setCurrentImage(Frequencies)}>
            Vocals Processing
          </li>
           <li onMouseEnter={() => setCurrentImage(Mixing)}>
            Mixing
          </li>
           <li onMouseEnter={() => setCurrentImage(Mixingconsole)}>
            Mixing Console
          </li>
           <li onMouseEnter={() => setCurrentImage(Mastering)}>
            Mastering
          </li>
        </ul>
        <div className='topic-image'>
          <img src={currentImage}></img>
        </div>
     </div>
     <img src={Groupe} className='bg-element-1'></img>
    </div>
  </section>;
  
};

export default Topics;