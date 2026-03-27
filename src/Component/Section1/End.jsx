import { MoveUpRight } from 'lucide-react';
const End = () => {
    return (
        <div className="bg-white h-min  max-w-screen flex justify-between" >
            <div className=" bg-white w-1/3 h-100 flex flex-col mt-10 pl-17 pr-19" >
                <h2 className=" font-bold  text-4xl  leading-snug mt-10">Mohit<br></br><span className="bg-gray-100 rounded-full p-1   h-auto items-center ">Kumar</span><br></br>Saraswat</h2>
                <p className="text-gray-400">The silent humming of the server room was interrupted only by the sporadic blinking of blue LED lights, a sharp contrast to the chaotic, bustling city street just outside the window.
                </p>
                <div className="mt-20 ">
                <MoveUpRight size={30} strokeWidth={3} />
                </div>
            </div>
            <div className=" bg-white w-2/3 h-100 flex px-15 py-2 gap-15 mt-10 "  >
                <div className="relative  h-95 w-60 rounded-4xl" >
                    <img className="absolute h-95 w-60 rounded-4xl contrast-70" src="https://i.pinimg.com/736x/69/97/e2/6997e27d80a8c24a002f7ebe7407a69e.jpg" />
                    <div className="absolute">
                    <button className="bg-white rounded-full items-center justify-center p-2 mt-5 ml-10 h-9 w-9">1</button>
                    <p className= "mt-30 p-3 text-white font-bold">The rusted gate groaned in protest as Elias pushed it open, revealing a garden that had long since surrendered to the wild.</p>
                    <button className="bg-blue-700 rounded-full items-center justify-center p-1 ml-3 mt-5 ">Submitted</button>
                    </div>
                </div>
                <div className="relative  h-95 w-60 rounded-4xl" >
                    <img className="absolute h-95 w-60 rounded-4xl contrast-70" src="https://i.pinimg.com/736x/61/0f/af/610faf0f36f12ada18002bfe5427785b.jpg" />
                    <div className="absolute">
                    <button className="bg-white rounded-full items-center justify-center p-2 mt-5 ml-10 h-9 w-9">2</button>
                    <p className= "mt-30 p-3 text-white font-bold">The rusted gate groaned in protest as Elias pushed it open, revealing a garden that had long since surrendered to the wild.</p>
                    <button className="bg-blue-700 rounded-full items-center justify-center p-1 ml-3 mt-5 ">Submitted</button>
                    </div>
                </div>
                <div className="relative  h-95 w-60 rounded-4xl" >
                    <img className="absolute h-95 w-60 rounded-4xl contrast-70" src="https://i.pinimg.com/736x/ae/79/16/ae7916918cebc5428815f35941e511a7.jpg" />
                    <div className="absolute">
                    <button className="bg-white rounded-full items-center justify-center p-2 mt-5 ml-10 h-9 w-9">3</button>
                    <p className= "mt-30 p-3 text-white font-bold">The rusted gate groaned in protest as Elias pushed it open, revealing a garden that had long since surrendered to the wild.</p>
                    <button className="bg-blue-700 rounded-full items-center justify-center p-1 ml-3 mt-5 ">Submitted</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default End