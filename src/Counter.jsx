import { useEffect, useState } from "react";

export default function Counter({ target, duration = 2000 }) {

     const [count,setCount] = useState(0);
    
    useEffect(() => {
        let start = 0;
        const increment = target / (duration / 20); 
        const timer = setInterval(() => {
          start += increment;
          if (start >= target) {
            clearInterval(timer);
            setCount(target);
          } else {
            setCount(Math.floor(start));
          }
        }, 20);
    
        return () => clearInterval(timer);
      }, [target, duration]);
   
      
      return <span>{count}</span>;
    
}
 