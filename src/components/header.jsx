import img1 from "../assets/logo.svg"
import img2 from "../assets/clock.svg"
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { handleIsclose, handleIsopen } from "../redux/reducer/responsive"



export default function Header(){
    const items=useSelector((e)=>e.cart.items)
    const dispatch=useDispatch()
    const res=useSelector((e)=>e.isopen.setIsopen)
    return <>
    <div id="header" className=" relative lg:block md:hidden hidden w-full">
        <div className="absolute -top-2 left-0 z-10 bg-white">
            <img className="w-56 h-32" src={img1} alt="" />
        </div>
        <div>
        <div className="flex justify-between bg-red-600 text-white py-2 px-4 pl-60 ">
            <div className="flex gap-2 items-center">
            <img className="w-6 h-6" src={img2} alt="" />
            <p className="text-xl">12:00Pm-01:40Am</p>
            </div>
            <div className="flex gap-4 items-center">
                <h1 className="font-semibold text-3xl">Follow Us:</h1>
                <i className="fa-brands fa-facebook-f"></i>
                <i className="fa-brands fa-twitter"></i>
                <i className="fa-brands fa-linkedin"></i>
            </div>
        </div>
        <div className="lg:flex md:hidden justify-between bg-slate-900 text-white py-4 items-center px-12 pl-80 ">
            <ul className="flex gap-6  items-center text-2xl cursor-pointer ">
               <Link to="/"> <li className="hover:text-orange-400">Home <span className="ml-1 font-bold">+</span></li></Link>
               <Link to="/About"> <li className="hover:text-orange-400">About Us<span className="ml-1 font-bold">+</span></li></Link>
                <Link to="/Shop"><li className="hover:text-orange-400">Shop<span className="ml-1 font-bold">+</span></li></Link>
                <Link to="/Blog"><li className="hover:text-orange-400">Blog<span className="ml-1 font-bold">+</span></li></Link>
               <Link to="/Contact"> <li className="hover:text-orange-400">Contact<span className="ml-1 font-bold">+</span></li></Link>
            </ul>
         <div className="relative  cursor-pointer">
  <div className="text-3xl text-white transition-colors duration-300 hover:text-orange-400">
    <Link to="/Cart"><i className="fa-solid fa-shopping-cart"></i></Link>
  </div>
  <span className="absolute -top-2 -right-3 w-5 h-5 flex items-center justify-center  bg-orange-500 text-white text-xs rounded-full transition-colors duration-300 group-hover:text-yellow-300">{items.length}</span>
</div>

        </div>
        </div>

    </div>
    {/* mobile view */}
    <div>
    <div  className="lg:hidden md:flex flex justify-around md:border-2 border-0 md:border-gray-300  ">
        <div className="bg-white  h-32 px-4 items-center w-full flex justify-between">
        <img className="w-44 h-24 " src={img1} alt="" />
        <div className="flex gap-4 items-center">
        <Link to="/Cart"><i className="fa-solid fa-shopping-cart text-3xl md:text-4xl hover:text-orange-500">
              <span className="absolute top-5 right-[50px] md:right-[60px] w-9 h-9 md:w-11 md:h-11 md:top-3 flex items-center justify-center  bg-orange-500 text-white text-xs md:text-xl rounded-full transition-colors duration-300 ">{items.length}</span>
</i></Link>
        <i onClick={() => dispatch(handleIsopen())} className="fa-solid fa-bars text-3xl md:text-4xl"></i>
        </div>
        </div>
    </div>

    <div style={{display:res===true?"block":"none"}} className="bg-slate-50 border-l-2 border-orange-600 w-[85%]   h-screen p-4 ml-16 md:ml-32 absolute top-1 md:top-2 z-20 duration-500 transition-all ">
        <div className="">
        <div className="flex justify-between px-2">
        <img className="w-32 " src={img1} alt="" />
        <div>
        <i onClick={()=>dispatch(handleIsclose())} className="fa-solid fa-x  text-3xl rounded-full text-orange-600"></i>
        </div>
        </div>
        <div className="mt-7 space-y-2 px-2">
            <div className="flex justify-between text-3xl font-serif items-center">
                <Link to="/"><h >Home</h></Link>
                <Link to="/"><h1 className="font-bold text-4xl">+</h1></Link>
            </div>
            <hr className="border-[1px] border-black"/>
            <div className="flex justify-between text-3xl font-serif">
               <Link to="/About"> <h1>About</h1></Link>
                <Link to="/About"><h1 className="font-bold text-4xl">+</h1></Link>
            </div>
            <hr className="border-[1px] border-black"/>
            <div className="flex justify-between text-3xl font-serif">
                <Link to="/Shop"> <h1>Shop</h1></Link>
                 <Link to="/Shop"><h1 className="font-bold text-4xl">+</h1></Link>
            </div>
            <hr className="border-[1px] border-black"/>
            <div className="flex justify-between text-3xl font-serif">
                <Link to="/Blog"><h1>Blog</h1></Link>
                <Link to="/Blog"><h1 className="font-bold text-4xl">+</h1></Link>
            </div>
            <hr className="border-[1px] border-black"/>
            <div className="flex justify-between text-3xl font-serif">
                <Link to="/Contact"><h1>Contact</h1></Link>
                <Link to="/Contact"><h1 className="font-bold text-4xl">+</h1></Link>
            </div>
            <hr className="border-[1px] border-black"/>
        </div>
        <div>
            <h1 className="text-4xl font-semibold mt-3 mb-4">Contact Info:</h1>
            <div className="flex gap-2 items-center">
             <i className="fa-solid fa-location-dot text-2xl"></i>
             <h2>Mian Street,melbone</h2>
            </div>
            <div  className="flex gap-2 items-center">
            <i className="fa-solid fa-envelope"></i>
            <a href="#">Info@freheat.com</a>
            </div>
            <div  className="flex gap-2 items-center">
             <i className="fa-solid fa-clock"></i>
             <h1>Mon-Friday, 09am - 05pm</h1>
            </div>
            <div  className="flex gap-2 items-center">
             <i className="fa-solid fa-phone"></i>
             <h2>Phone:252:002345909</h2>
            </div>
        </div>
        <button className="bg-red-600 text-white w-full py-2 rounded-xl font-semibold text-3xl mt-4"><i className="fa-solid fa-cart-shopping text-2xl mr-2"></i> Order Now</button>
        <div className="mt-3 flex gap-6 ml-4">
            <i className="fa-brands text-2xl border-2 border-black rounded-full w-10 h-10 p-1 fa-facebook-f"></i>
            <i className="fa-brands text-2xl border-2 border-black rounded-full w-10 h-10 p-1 fa-twitter"></i>
            <i className="fa-brands text-2xl border-2 border-black rounded-full w-10 h-10 p-1 fa-youtube"></i>
            <i className="fa-brands text-2xl border-2 border-black rounded-full w-10 h-10 p-1 fa-linkedin-in"></i>
        </div>
    </div>
    </div>
    </div>
    
    </>
}