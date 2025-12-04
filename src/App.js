import React,{useEffect} from "react";
import { useSelector } from "react-redux";
import ThemeToggle from "./components/ThemeToggle";
import "./styles.css";
export default function App(){
 const theme=useSelector(s=>s.themeState.theme);
 useEffect(()=>{ document.body.className=theme; },[theme]);
 return <ThemeToggle />;
}