
const Footer = (props)=>{
    const {isDark} = props;

    return <div className={` ${isDark ? 'bg-purple-500':'bg-[white]'} p-8 rounded-t-lg`}>
        <div className={`${isDark ? '':'text-cyan-800'} font-bold`}>
            &copy; {new Date().toLocaleString('default',{year:'numeric',month:'long'})}  Batong Gevaise. All RightsReserved
        </div>
        <div className={`${isDark ? '':'text-cyan-800'} text-xl`}>
            For more info about Batong Gevaise; Email us at batonggevaise@gmail.com<br />
            You can also reach out on All social Media Platforms with the name Batong Gevaise.
        </div>
    </div>

};
export default Footer;