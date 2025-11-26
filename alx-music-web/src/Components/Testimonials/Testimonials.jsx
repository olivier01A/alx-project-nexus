import React from 'react';
import "./Testimonials.css";
import { Imagea, Imageb, Imagec } from '../../assets';


const Testimonials = () => {
  return ( 
  <section id='testimonials' className='dark-gray'>
      <div className='wrapper'>
        <h2>What Our Students Say</h2>
        <div className='content-container'>
          <div className='testimonial'>
            <img src={Imagea} alt=''/>
            <div className="reviewer-details">
              <div className='name'>Peter Adams</div>
              <div className='company-name'>Google</div>
              <div className='review'>
                This is a great couse. I got to learn a lot.
              </div>
            </div>
          </div>

           <div className='testimonial'>
            <img src={Imageb} alt=''/>
            <div className="reviewer-details">
              <div className='name'>Robert Fox</div>
              <div className='company-name'>Instagram</div>
              <div className='review'>
                I got to learn a lot about Music Production with this course:)
              </div>
            </div>
          </div>

           <div className='testimonial'>
            <img src={Imagec} alt=''/>
            <div className="reviewer-details">
              <div className='name'>Emily Smith</div>
              <div className='company-name'>Apple</div>
              <div className='review'>
                Awesome! Great job!!
              </div>
            </div>
          </div>
        </div>
      </div>
  </section>
  );
};

export default Testimonials;