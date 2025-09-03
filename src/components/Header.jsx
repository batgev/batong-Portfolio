import {Link} from 'react-router-dom';
const Header = (props)=>{
      const {isHDark} = props;
    return <header className="flex flex-col gap-[5rem] items-center">
            
            <div id="home" className='flex flex-col gap-8'>
                    <div className={`flex gap-8 text-cyan-800 transition duration-500 ease-in m-2 border-r-4 border-b-4 py-2 border-gray-600 px-2 shadow shadow-[gray] rounded-sm transition duration-500 ease-in-out hover:scale-[1.1]`}>
                    <div className='flex flex-col justify-center gap-2'>
                        Hi!, am <span className='font-bold text-xl'>Gevaise Batong</span>
                        A React Frontend Developer
                    </div>
                    <div>
                        <img src="/IMG-20250607-WA0005.jpg" alt=""  className='w-[200px] h-[200px] rounded-[200px] border-4 border-[orange]'/>
                    </div>
                </div>
                <div className='flex gap-8 justify-center '>
                    <span className={`font-bold text-xl ${isHDark ? 'text-cyan-800':'text-cyan-800'} `}>Skills:</span>
                    <img src="/icons/html-logo.png" alt="html-logo" title='HTML' className='transition duration-500 ease-in-out hover:scale-[1.2]'/>
                    <img src="/icons/css-logo.png" alt="css-logo" title='CSS' className='transition duration-500 ease-in-out hover:scale-[1.2]'/>
                    <img src="/icons/js-logo.png" alt="js-logo" title='JavaScript' width={24} className='transition duration-500 ease-in-out hover:scale-[1.2]'/>
                    <img src="/icons/react-logo.png" alt="react-logo" title='React' className='transition duration-500 ease-in-out hover:scale-[1.2]'/>
                </div>
            </div>
    </header>
};
export default Header;