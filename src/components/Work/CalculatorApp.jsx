
const CalculatorApp = ()=>{
    
    const dispalyNumberPressed = (number)=>{
        const display =  document.getElementById('display');
      display.value += number;
    }
    const handleClear = ()=>{
        const display =  document.getElementById('display');
        display.value = "";
    }
    const handleCalculate = ()=>{
        const display =  document.getElementById('display');

        display.value = eval(display.value);
    }
    return <div>
            <div className="ml-8 border-4 border-cyan-800 flex flex-col items-center w-64 p-2 bg-gray-800 rounded-sm">
                    <input type="text" id="display" readOnly className="border-2 border-cyan-800 h-24 outline-none text-right text-2xl p-2 w-[200px] mt-2 rounded-lg" placeholder="0" />
                <div className="text-[white]">
                    <button className="rounded-full border-2 border-[orange]  text-2xl w-8 m-2" onClick={()=>dispalyNumberPressed('7')}>7</button>
                    <button className="rounded-full border-2 border-[orange]  text-2xl w-8 m-2" onClick={()=>dispalyNumberPressed('8')}>8</button>
                    <button className="rounded-full border-2 border-[orange]  text-2xl w-8 m-2" onClick={()=>dispalyNumberPressed('9')}>9</button>
                    <button className="rounded-full border-2 border-[orange]  text-2xl w-8 m-2" onClick={()=>dispalyNumberPressed('*')}>x</button><br />
                    <button className="rounded-full border-2 border-[orange]  text-2xl w-8 m-2" onClick={()=>dispalyNumberPressed('4')}>4</button>
                    <button className="rounded-full border-2 border-[orange]   text-2xl w-8 m-2" onClick={()=>dispalyNumberPressed('5')}>5</button>
                    <button className="rounded-full border-2 border-[orange]  text-2xl w-8 m-2" onClick={()=>dispalyNumberPressed('6')}>6</button>
                    <button className="rounded-full border-2 border-[orange]  text-2xl w-8 m-2" onClick={()=>dispalyNumberPressed('-')}>-</button><br />
                    <button className="rounded-full border-2 border-[orange]  text-2xl w-8 m-2" onClick={()=>dispalyNumberPressed('1')}>1</button>
                    <button className="rounded-full border-2 border-[orange]  text-2xl w-8 m-2" onClick={()=>dispalyNumberPressed('2')}>2</button> 
                    <button className="rounded-full border-2 border-[orange]  text-2xl w-8 m-2" onClick={()=>dispalyNumberPressed('3')}>3</button> 
                    <button className="rounded-full border-2 border-[orange]  text-2xl w-8 m-2" onClick={()=>dispalyNumberPressed('+')}>+</button><br />
                    <button className="rounded-full border-2 border-[orange]  text-2xl w-8 m-2" onClick={()=>dispalyNumberPressed('0')}>0</button> 
                    <button className="rounded-full border-2 border-[orange] w-8 text-2xl m-2 text-center" onClick={()=>dispalyNumberPressed('.')}>.</button>
                    <button className="rounded-full border-2 border-[orange]  text-2xl m-2 px-2" onClick={handleCalculate}>=</button>
                    <button className="rounded-full border-2 border-[orange] m-2 px-2 py-2" onClick={handleClear}>Cls</button>
                </div>
            </div>
    </div>
}
export default CalculatorApp;