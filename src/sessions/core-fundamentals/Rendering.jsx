const Greeting = ({name}) =>{
    return(
        <p>{`Good ${new Date().getHours() < 12? "morning" : "evening"} ${name}`}</p>
    )
}

const ColouredBox = ({color}) => {
    return(
        <div style={{backgroundColor: color, height:"100px", width:"100px", margin: "10px"}}>

        </div>
    )
}


const Rendering = () => {
  return (
    <div>
        <Greeting name="Shreya"/>
        <div style={{ display: "flex" }}>
             <ColouredBox color="blue"/>
             <ColouredBox color="red"/>
             <ColouredBox color="yellow"/>
        </div>
    </div>
  )
}

export default Rendering