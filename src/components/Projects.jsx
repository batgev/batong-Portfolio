import CalculatorApp from "./Work/CalculatorApp";
import ToDo from "./Work/Todo";

const Projects = (props)=>{
    const {sectionRef,isDark} = props;
    return <div  className="flex flex-col  items-center w-[100%] ">
        <h2 className="text-cyan-800 font-bold ">Projects built By Gevaise.</h2>
        <span className={`text-2xl font-bold ${isDark ? "":'text-[white]'}`}>Give them a try!</span>
        <div ref={sectionRef} className="flex flex-col gap-8 md:gap-2 md:flex-row mt-8">
             <ToDo isDark={isDark}/>
             <CalculatorApp />
             
        </div>
        
            
    </div>
};

export default Projects;