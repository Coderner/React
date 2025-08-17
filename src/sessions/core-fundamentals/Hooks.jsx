import { useState, useEffect } from "react"; 

const Hooks = () => {

  const [toggle, setToggle] = useState("show");
  const [count, setCount] = useState(0);

  function changeTitle(){
       document.title = `You clicked ${count} times`;
  }

  useEffect(()=>{
    changeTitle();
  },[count])

  return (
    <div>
        <button 
          onClick={() => {
              toggle==="show"?setToggle("hide"):setToggle("show")
              setCount(count=>count+1)
          }}
        >
            Toggle Display
        </button>
        <p style={{display: toggle==="show"?"block":"none"}}>This is a para!</p>
    </div>
  )
}

export default Hooks