
const Contact = (props)=>{
    const {sectionRef,isDark} = props;
    return <div className="flex flex-col items-center">
        <span className={`${isDark ? '':'text-[white]'} font-bold text-[18px] mb-4`}>Am looking forward to oppotunities to contribute to meaniful tech work.</span>
        <form action="https://formspree.io/f/xqadwjky" method="POST" className="flex flex-col gap-4 w-[300px] border-2 border-[green] md:w-[400px] p-2 mb-8">
            <h1 className="text-center font-bold text-cyan-800 text-2xl">Message Me</h1>
            <input type="text" placeholder="FullName" required name="FullName" className="border-2 border-cyan-800 p-2 rounded-[10px] bg-gray-200"/>
            <input ref={sectionRef}  type="email" placeholder="Email" required name="Email" className="border-2 border-cyan-800 p-2 rounded-[10px] outline-none bg-gray-200"/>
            <textarea name="Message" id="" placeholder="Message......" className="border-2 border-cyan-800 p-2 rounded-[10px] outline-none bg-gray-200" />
            <button type="submit" className="bg-[green] text-[white] px-2 rounded-[10px] font-bold py-2">Send</button>
        </form>
        <span className={`${isDark ? '':'text-[white]'} font-bold text-4xl`}>Or</span>
        <span className={`${isDark ? '':'text-[white]'}`}>Send a Donation To: <span className="text-cyan-800 font-bold text-2xl">+233598778437</span></span>
    </div>
};
export default Contact;