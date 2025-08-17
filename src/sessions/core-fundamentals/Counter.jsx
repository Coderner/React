import {useState} from "react";

const Counter = ({step=1}) => {

  const [count,setCount] = useState(0);

  return (
    <div style={{width:"100%", alignItems:"center"}}>
        <div style={{display:"flex", gap:"10px", marginBottom:"5px"}}>
            <button onClick={()=>setCount(prev => Math.max(prev-step,0))} style={{padding:"10px"}}>
                -
            </button>
            <div style={{padding:"10px"}}>{count}</div>
            <button onClick={()=>setCount(prev=>prev+step)} style={{padding:"10px"}}>
                +
            </button>
        </div>
        <button onClick={()=>setCount(0)}>Reset</button>
    </div>
  )
}

export default Counter