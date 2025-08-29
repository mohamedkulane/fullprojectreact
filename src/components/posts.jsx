function Dishes (){
    return <>

{/* code kaan waa magaca may be ina ku wareertid */}
<div className="flex relative mt-14">
    <div className=" sm:pl-[40%] pl-14 pt-10" >
    <h1 className="text-orange-500 text-xl pl-5 "><i className="fa-solid fa-bell-concierge text-red-500"></i>POPULAR DISHES<i className="fa-solid fa-bell-concierge text-red-500"></i></h1>
    <h1 className="text-3xl font-semibold">Best selling Dishes</h1>
    </div>
    <div className="absolute right-1 sm:block hidden">
    <img className="animate-bounce" src="https://gramentheme.com/html/fresheat/assets/img/shape/popularDishesShape1_2.png" alt="" />
</div>
</div>



     {/* code ka meeshan ooka bilaawana */}

    <div className="mt-24 grid sm:space-y-0 space-y-6 lg:grid-cols-5 md:grid-cols-3  justify-evenly">        
      <div className="w-[250px] h-[330px]   bg-white text-center space-y-1 rounded-lg relative ">
     <div className=" w-9 absolute right-1 space-y-2 pt-1">

     <i className="fa-regular fa-heart text-2xl bg-rose-600 text-white rounded-full "></i>
     <i  className="fa-solid fa-bag-shopping text-2xl  text-black"></i>
     <i  className="fa-regular fa-eye text-2xl"></i>
     </div>
        <img className="ml-11 pt-10 p-1 rounded-full " src="https://gramentheme.com/html/fresheat/assets/img/food-items/item1_3.png" alt="" />
            <h3 className=" font-semibold text-xl">Chicken Fried Rice</h3>
            <p className="mt-7">The register fee</p>
            <span className="text-red-600 font-semibold">20.66$</span>
        </div>



        <div className="w-[250px] h-[330px]   bg-white text-center space-y-1 rounded-lg relative">
     <div className=" w-9 absolute right-1 space-y-2 pt-1">

     <i className="fa-regular fa-heart text-2xl bg-rose-600 text-white rounded-full "></i>
     <i  className="fa-solid fa-bag-shopping text-2xl  text-black"></i>
     <i  className="fa-regular fa-eye text-2xl"></i>
     </div>
        <img className="ml-11 pt-10 p-1 rounded-full " src="https://gramentheme.com/html/fresheat/assets/img/dishes/dishes1_2.png" alt="" />
            <h3 className=" font-semibold text-xl">Chicken Fried Rice</h3>
            <p className="mt-7">The register fee</p>
            <span className="text-red-600 font-semibold">20.66$</span>
        </div>



        <div className="w-[250px] h-[330px]   bg-white text-center space-y-1 rounded-lg relative">
     <div className=" w-9 absolute right-1 space-y-2 pt-1">

     <i className="fa-regular fa-heart text-2xl bg-rose-600 text-white rounded-full "></i>
     <i  className="fa-solid fa-bag-shopping text-2xl  text-black"></i>
     <i  className="fa-regular fa-eye text-2xl"></i>
     </div>
        <img className="ml-11 pt-10 p-1 rounded-full " src="https://gramentheme.com/html/fresheat/assets/img/dishes/dishes1_3.png" alt="" />
            <h3 className=" font-semibold text-xl">Chicken Fried Rice</h3>
            <p className="mt-7">The register fee</p>
            <span className="text-red-600 font-semibold">20.66$</span>
        </div>



        <div className="w-[250px] h-[330px]   bg-white text-center space-y-1 rounded-lg relative">
     <div className=" w-9 absolute right-1 space-y-2 pt-1">

     <i className="fa-regular fa-heart text-2xl bg-rose-600 text-white rounded-full "></i>
     <i  className="fa-solid fa-bag-shopping text-2xl  text-black"></i>
     <i  className="fa-regular fa-eye text-2xl"></i>
     </div>
        <img className="ml-11 pt-10 p-1 rounded-full " src="https://gramentheme.com/html/fresheat/assets/img/dishes/dishes1_4.png" alt="" />
            <h3 className=" font-semibold text-xl">Chicken Fried Rice</h3>
            <p className="mt-7">The register fee</p>
            <span className="text-red-600 font-semibold">20.66$</span>
        </div>



        <div className="w-[250px] h-[330px]   bg-white text-center space-y-1 rounded-lg relative">
     <div className=" w-9 absolute right-1 space-y-2 pt-1">

     <i className="fa-regular fa-heart text-2xl bg-rose-600 text-white rounded-full "></i>
     <i  className="fa-solid fa-bag-shopping text-2xl  text-black"></i>
     <i  className="fa-regular fa-eye text-2xl"></i>
     </div>
        <img className="ml-11 pt-10 p-1 rounded-full " src="https://gramentheme.com/html/fresheat/assets/img/dishes/dishes1_5.png" alt="" />
            <h3 className=" font-semibold text-xl">Chicken Fried Rice</h3>
            <p className="mt-7">The register fee</p>
            <span className="text-red-600 font-semibold">20.66$</span>
        </div>


    </div>

    <div className="flex mt-10">
        <img className="sm:block hidden" src="https://gramentheme.com/html/fresheat/assets/img/shape/popularDishesShape1_1.png" alt="" />
        <div>
        <button className="bg-red-600  text-white px-9 py-3 hover:bg-orange-500 sm:ml-[430px] ml-24">ORDER NOW  <i className="fa-solid fa-arrow-right bg-white text-red-500"></i></button>

        </div>
    </div>
    </>
}
export default Dishes