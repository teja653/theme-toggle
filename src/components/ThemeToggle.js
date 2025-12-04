import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { TOGGLE_THEME } from "../redux/themeReducer";
export default function ThemeToggle(){
 const dispatch=useDispatch();
 const theme=useSelector(s=>s.themeState.theme);
 return (
  <div className="app-container">
   <h1>Theme Toggle (Dark / Light Mode)</h1>
   <button onClick={()=>dispatch({type:TOGGLE_THEME})}>
    {theme==="light"?"Switch to Dark Mode":"Switch to Light Mode"}
   </button>
  </div>
 );
}