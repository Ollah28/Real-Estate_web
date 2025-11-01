import react from 'react';
import './hero.css'; 
import { HiLocationMarker } from 'react-icons/hi'; 

const Hero = () => {
  return (
    <section className="hero-wrapper">
        <div className="innerWidth padding hero-container flexCenter">


            {/* left side */}
            <div className="flexColStart  hero-left">

               <div className="hero-title">

                <div className="orange-circle"></div>


                <h1>
                    Discover <br />most suitable <br /> property
                </h1>
               </div>

               <div className="flexColStart hero-des">
                <span>Find a variety of properties that suit your needs</span>
                <span>Forget all difficulties in finding a residence for you</span>
            
               </div>


               <div className="flexCenter search-bar">
                
                <HiLocationMarker color="var(--blue)" size={25}/> 
                <input type="text" />
                <button className='button'>Search</button>
               </div>



            </div>

           

            {/* right side */}

            <div className="hero-right flexCenter">
                <div className="image-container">
                    <img src="./hero-image.png" alt="" />
                </div>
            </div>
         </div>   
     </section>
  )
};

export default Hero;