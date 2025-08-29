import { useDispatch } from "react-redux"
import { Addcart } from "../redux/reducer/count"

export default function Products({main}){
    const dispatch=useDispatch()
    function handlePost(){
        dispatch(Addcart(main))
    }
    return <>
    <div className="relative mt-12 " >
        <img id="img" className="w-40 h-40 rounded-full hover:scale-110 transition-all duration-300 lg:ml-[5rem] md:ml-[3rem] ml-[4.7rem] border-2 border-dashed z-10 absolute -top-14  border-red-600 p-1 " src={main.image} alt="" />       
        <div id="boxes" className="bg-white drop-shadow-xl lg:w-[290px] md:w-[250px] text-center lg:h-96 md:h-[400px] h-[400px] rounded-lg  lg:ml-5 md:ml-0 z-0 border-t-2 border-gray-300 ">
            <div className="pt-28">
            <h1 className="text-3xl font-semibold">{main.title}</h1>
            <div className="flex gap-3 text-yellow-500 sm:ml-16 ml-24 mb-1 mt-3">
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star"></i>
                <i className="fa-solid fa-star text-gray-400"></i>
            </div>
            <h4 className="text-xl">{main.description}</h4>
            <h1 className="text-2xl font-semibold">${main.price}</h1>
            <button onClick={handlePost} id="btn" className="bg-red-50 py-3 text-black rounded-full px-10 font-semibold lg:mt-4 md:mt-2 mt-5">
            <span >Order Now </span>
            </button>
        </div>
        </div>
    </div>
    </>
}