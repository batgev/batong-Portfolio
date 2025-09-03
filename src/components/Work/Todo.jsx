import { useState } from "react";
const ToDo= (props)=>{
    const {isDark} = props;
    const [tasks,setTask] = useState(["My portfolio","Contact Me","I develop websites"]);
    const [newTask,setNewTask] = useState("");

    const handleChange = (event)=>{
        setNewTask(event.target.value);
    }
    const handleClick = ()=>{
        if(newTask.trim() !==""){
            setTask(t=>[...t,newTask])
            setNewTask("")
        }
        
    }
    const handleDelete = (index)=>{
        const updatedTask = tasks.filter((task,i)=> i !== index)
        setTask(updatedTask)
    }
    const handleMoveUp = (index)=>{
        if(index > 0){
             const newUpdatedTask = [...tasks];
        [newUpdatedTask[index],newUpdatedTask[index-1]] = [newUpdatedTask[index - 1],newUpdatedTask[index]]
        
            setTask(newUpdatedTask)
        }
       
        
    }

     const handleMoveDown = (index)=>{
        if(index < tasks.length -1){
             const newUpdatedTask = [...tasks];
        [newUpdatedTask[index],newUpdatedTask[index+1]] = [newUpdatedTask[index + 1],newUpdatedTask[index]]
        
            setTask(newUpdatedTask)
        }
       
        
    }
    return <div >
        <div className="flex flex-col items-center gap-8 border-4 border-gray-500 rounded-lg ml-2 mr-2 ">
            <h2 className={`text-center font-bold ${isDark ? '':'text-[white]'}`}>My ToDO List App</h2>
        <div className="flex">
            <input type="text" placeholder="Add a Todo Item.." className="border-l-2 border-t-2 border-b-2  border-cyan-700 px-2 rounded-l-lg outline-none" value={newTask} onChange={handleChange}/>
            <button className="bg-[green] px-2 text-[white] font-bold rounded-r-lg" onClick={handleClick}>Add</button>
        </div>
            <ul>
                {tasks.map((task,index)=>
                    <li key={index} className="border-2 border-cyan-700 bg-gray-200 m-2 px-2 py-[5px] rounded-lg font-bold mb-4">
                        <div className="flex flex-col md:flex-row justify-around md:gap-2 gap-[1px] items-center">
                            <div>{task}</div>
                            <div>
                                <button className="bg-[red] text-[white] rounded-[5px] px-2 shadow shadow-[black]  h-8" onClick={()=>handleDelete(index)}>Delete</button>
                        <button className="bg-yellow-600 text-[white] rounded-[5px] px-2 shadow shadow-[black]  h-8 w-24" onClick={()=>handleMoveUp(index)}>Move Up</button>
                        <button className="bg-cyan-700 text-[white] rounded-[5px] px-2 shadow shadow-[black] h-8 w-[120px]" onClick={()=>handleMoveDown(index)}>Move Down</button>
                            </div>
                        </div>
                    </li>
                )}
        </ul>
        </div>
    </div>
};
export default ToDo;