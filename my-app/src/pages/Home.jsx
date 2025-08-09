import React,{useEffect,useState} from 'react'
import './GlowDiv.css';

const Home = () => {
  const[isGlowing, setIsGlowing] = useState(false)

  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      const hours = now.getHours();

      if (hours >= 17 || hours < 6) {
        setIsGlowing(true);
      } else {
        setIsGlowing(false);
      }
    };

    checkTime();
    //ChatGpt
    const interval = setInterval(checkTime, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <div className={`box ${isGlowing ? 'glow' : ''}`}>
      {isGlowing ? 'Glowing (5 PM - 6 AM)' : 'Not Glowing (6 AM - 5 PM)'}
    </div>

    </div>
  )
}

export default Home
