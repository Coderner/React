import {useEffect, useState} from "react";

const Timer = () => {
  const [timer,setTimer] = useState(0);
  const [startTimer, setStartTimer] = useState(true);

  useEffect(()=>{
     if(!startTimer)
        return;

     const id = setInterval(()=>{
        setTimer(prev=>prev+1);
     },1000);

     return ()=>clearInterval(id);

  },[startTimer]);

  return (
    <div>
        <div>{timer}</div>
        <div style={{display:"flex", gap:"10px", padding:"20px"}}>
             <button style={{padding:"10px"}} onClick={()=> setStartTimer(true)} disabled={startTimer}>
                Start
            </button>
             <button style={{padding:"10px"}} onClick={()=> setStartTimer(false)} disabled={!startTimer}>
                Pause
            </button>
             <button style={{padding:"10px"}} onClick={()=>setTimer(0)}>
                Reset
            </button>
        </div>
    </div>
  )
}

export default Timer