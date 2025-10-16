import React, { useState , useRef, useEffect  } from 'react'

export default function SpeedCalci() {
    const[input , setInput]=useState("")
     const text = "You Type We Calculate"
      const [time, setTime] = useState(0);
      const timerRef = useRef(null);
     const startTimer = () => {
    if (timerRef.current) return;
    timerRef.current = setInterval(() => setTime((t) => t + 1), 1000);
    
  };
   useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const getAccuracy = () => {
    if (input.length === 0) return 0;
    let correct = 0;
    for (let i = 0; i < input.length; i++) {
      if (input[i] === text[i]) correct++;
    }
    return ((correct / text.length) * 100).toFixed(2);
  };

  
  
  return (
    <div>
    <center> <h1 className='bg-green-500 m-4' >TYPING SPEED CALCULATOR</h1> <br /> <br />
      <p>{text}</p>
      <textarea name="Type Here" placeholder='Type Here' onChange={(timer) => {
          setInput(timer.target.value);
          startTimer();
        }}></textarea> <br />   

        Time : {time}s <br /> <br />
         Accuracy : {getAccuracy()}%
</center>
    </div>
  )
}

