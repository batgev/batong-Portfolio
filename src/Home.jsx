import Header from "./components/Header";
import {useState,useEffect} from 'react';
import About from "./components/About";
import {Link} from 'react-router-dom';
import { useRef } from "react";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/footer";
const Home = ()=>{
    const sectionARef = useRef(null);
    const sectionBRef = useRef(null);
    const sectionCRef = useRef(null);
    const [isDark,setIsDark] = useState(true);
    const [theme,setTheme] = useState("");
    useEffect(()=>{
        if(theme==="Light"){
            setIsDark(true)
        }else if(theme==="Dark"){
            setIsDark(false);
        }
    },[theme]);

    const handleTheme = (event)=>{
        setTheme(event.target.value)
        
    }
    const handleScrollTo=(ref)=>{
        if(ref.current){
            ref.current.scrollIntoView({behavior:'smooth'});
        }
    }
    return <div className={`flex  flex-col gap-8 h-[100%] ${isDark ? 'bg-[white]':'bg-[#12131d]'} transition duration-700 ease-in-out `}>
        <select value={theme} onChange={handleTheme} className={`w-[110px] outline-none mt-2 ml-2 rounded-lg shadow shadow-lg ${isDark ? 'bg-[black] text-[white]':'bg-[white]'}`}>
            <option value="Light" name="colorControl">Light Theme</option>
             <option value="Dark">Dark Theme</option>
            </select>
            <div className={`flex gap-4 justify-center ${isDark ? 'text-[black]':'text-[white]'} transition duration-500 ease-in font-bold text-xl`}>
                <Link to="#home">Home</Link>
                <Link to="#" onClick={()=>handleScrollTo(sectionARef)}>About</Link>
                <Link to="/" onClick={()=>handleScrollTo(sectionBRef)}>Projects</Link>
                <Link to="/" onClick={()=>handleScrollTo(sectionCRef)}>Contact me</Link>
                
            </div>
        <Header isHDark={isDark}/>
        <hr />
        <About isDark={isDark} sectionRef={sectionARef}/>
        <hr />
        <Projects sectionRef={sectionBRef} isDark={isDark}/>
        <hr />
        <Contact sectionRef={sectionCRef} isDark={isDark}/>
        <Footer  isDark={isDark}/>
    </div>
};
export default Home;