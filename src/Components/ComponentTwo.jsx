  import avatar from './avatar.jpeg';
    import "./External.css";
const ComponentTwo=()=>{
    return(
        <>
        <div style={{backgroundColor:"white"}}>
        <fieldset style={{width:"60vh",backgroundColor:"white"}} className="field">
          <h2>Team Card</h2>  
        <img src={avatar}  width={"10vh"} height={"30vh"} style={{marginTop:"30px",borderColor:"balck",borderStyle:"groove",borderRadius:"100vh"}}/>
        <h2 style={{color:"violet"}}>Name: Reagdapa Aswini</h2>
        <h2  style={{color:"violet"}}>Role: Software Developer</h2>
        <h2 style={{color:"violet",textAlign:"left",marginLeft:"50px"}}>Skills:<ol>
            <li>html</li>
            <li>Css</li>
            <li>JavaScript</li>
            <li>Python</li>
            <li>java</li>
            <li>Sql</li>
            </ol></h2>
        </fieldset>
        </div>
        </>
    )
}
export default ComponentTwo;