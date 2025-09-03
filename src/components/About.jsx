
const About = (props)=>{
    const {isDark,sectionRef} = props;
    return <div className={`m-8 flex flex-col gap-8 justify-center items-center`}>
        <div  className="flex gap-2 justify-center items-center md:flex md:gap-8 md:items-center md:justify-center">
            <div className="border-r-4 border-t-4 border-cyan-700 px-2 py-2 rounded-t-lg shadow shadow-[black] transition duration-500 ease-in-out hover:scale-[1.5]  hidden lg:block">
                <img src="/about-img.jpg" alt=""  className="w-[200px] rounded-full md:w-[200px] md:h-[200px] border-2 border-[red] shadow shadow-[black]"/>
            </div>
            <div ref={sectionRef} className="md:ml-[6rem] ml-[0.5rem] transition duration-500 ease-in-out hover:scale-[0.9]" style={{fontFamily:'sans-serif,Arail'}}>
                <div className="bg-cyan-500 w-[60vw]  md:w-[40vw] p-2 md:p-4 text-cyan-100 text-[15px] md:text-xl font-bold " style={{borderTopRightRadius:'1.5rem',
                    borderTopLeftRadius:'2rem'
                }}> 
                    <span>
                        I am a 22 year old Passionate Frontend Web Developer && Software developer.
                    </span>
                </div>
                <div className="bg-red-400 p-2 md:w-[50vw] md:text-xl text-red-50  md:ml-[10rem] ml-[32px]" style={{borderTopRightRadius:'2rem'}}>
                    
                I have gained experience and certificates over my learning journey in the past 2 years.
                I love to build amazing fontend web apps.I code in python a lot too.
                </div>
                <div className="bg-green-600 text-[white] p-2 md:w-[40vw] rounded-l-lg md:font-bold mr-[30px]"> 
                In view of becoming a software developer and Engineer, I decided to learn Web development First,and now am a React developer.
                </div>
            </div>
        </div>
        <div className="flex items-center animate-pulse">
            <hr className="bg-gray-500 h-[3px] md:w-24 w-[60px]"/>
            <span className={`font-bold border-2 border-red-500 px-2 rounded-full ${isDark ? '':'text-yellow-500 bg-[white]'}`}>More About Me</span>
            <hr className="bg-gray-500 h-[3px] md:w-24 w-[60px]"/>
        </div>
        
        <div className="flex flex-col gap-2 border-4 border-cyan-800 p-2 w-[300px] md:w-[55vw] lg:w-[50vw] rounded-lg shadow shadow-lg bg-yellow-100 md:hover:scale-[1.5] transition duration-500 ease-in-out">
            <h1 className="font-bold  bg-gray-400 rounded-lg text-cyan-800 shadow shadow-[gray] text-center">Skills</h1>
           
           <span className="flex flex-col md:flex-row bg-[white] shadow shadow-[black] rounded-lg">
            <button className="  bg-yellow-600 text-[white] rounded-lg px-2 shadow shadow-lg m-2 font-bold outline-none">HTML5</button> 
            <button className="  bg-yellow-600 text-[white] rounded-lg px-2 shadow shadow-lg m-2 font-bold outline-none">CSS3</button>
           <button className="  bg-yellow-600 text-[white] rounded-lg px-2 shadow shadow-lg m-2 font-bold outline-none">JavaScript</button>
           <button className="  bg-yellow-600 text-[white] rounded-lg px-2 shadow shadow-lg m-2 font-bold outline-none">Tailwind CSS</button>
           <button className="  bg-yellow-600 text-[white] rounded-lg px-2 shadow shadow-lg m-2 font-bold outline-none">React</button>
           </span>
           <span className="font-bold text-cyan-800 ">Am also good at:</span>
           <div className="flex flex-col md:flex-row gap-2 bg-[white] shadow shadow-[black] rounded-lg">
            <button className="  bg-green-600 text-[white] rounded-lg px-2 shadow shadow-lg m-2 font-bold outline-none">C</button>
            <button className="  bg-green-600 text-[white] rounded-lg px-2 shadow shadow-lg m-2 font-bold outline-none">C++</button>
            <button className="  bg-green-600 text-[white] rounded-lg px-2 shadow shadow-lg m-2 font-bold outline-none">Python</button>
            <button className="  bg-green-600 text-[white] rounded-lg px-2 shadow shadow-lg m-2 font-bold outline-none">Excell</button>
             <button className="  bg-green-600 text-[white] rounded-lg px-2 shadow shadow-lg m-2 font-bold outline-none">Git</button>
             <button className="  bg-green-600 text-[white] rounded-lg px-2 shadow shadow-lg m-2 font-bold outline-none">GitHub</button> 
           </div>
        </div>
    </div>
        
    
};
export default About;