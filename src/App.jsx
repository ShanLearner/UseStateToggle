import './App.css'
import { useState } from "react";
import Home from './Home';
function App(){
 let [display,setDisplay]=useState(false);
  
  return <>
   
   <button onClick={()=>{setDisplay(!display)}}>Hide/Show</button>
   {
    display?<Home/>:<h3>click above Button To Show</h3>
   }
   
  </>
}
export default App;