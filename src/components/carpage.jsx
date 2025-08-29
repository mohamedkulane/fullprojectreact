import { useDispatch, useSelector } from "react-redux"

import { useEffect } from "react"
import { calculatePrice, removeCart } from "../redux/reducer/count"

export default function Cartpage (){
    const items=useSelector((e)=>e.cart.items)
    const totalprice=useSelector((e)=>e.cart.totalPrice)
    const dispatch=useDispatch()
    function handleremove(itemindex){
        dispatch(removeCart(itemindex))
        dispatch(calculatePrice())
    }
    useEffect(()=>{
        dispatch(calculatePrice())
    },[])
    return <div className="  lg:ml-32 ml-6 lg:mt-40 mt-12  p-4 mb-40">
        <div className="grid lg:grid-cols-2 grid-cols-1 md:grid-cols-2 gap-10">
        {
            items.map((data,index)=>{
                return <>
                    <div className="flex gap-6 border-2 border-white lg:w-72 w-80   bg-white drop-shadow-md p-2 rounded-md">
                    <img className="w-20 h-20 rounded-lg" src={data.image} alt="" />
                    <div>
                        <h1 className="text-xl font-semibold text-red-500">{data.title}</h1>
                        <h1 className="text-xl font-semibold text-black">${data.price}</h1>
                        <button onClick={()=>handleremove(index)} className="bg-orange-100 ml-12 text-black px-3 py-1 rounded-2xl">Remove</button>
                    </div>
                    </div>
                
                </>
            })
        }
        </div>
        <div className="mt-12 ">
            <hr />
            <div className="flex gap-4 items-center lg:ml-0 ml-16">
            <h1 className="text-2xl font-semibold">Total cost:</h1>
            <span className="text-2xl font-semibold">${totalprice}</span>
            </div>
        </div>
    </div>
}