function Food (){
    return <>
     <h2 className="text-center text-xl mt-28 text-red-500"><i className="fa-solid fa-bell-concierge text-red-500"></i>Best Food <i className="fa-solid fa-bell-concierge text-red-500"></i></h2>
    <h1 className="text-center mt-5 font-semibold text-3xl ">Popular Food Items</h1>
    <div className=" grid lg:grid-cols-4 md:grid-cols-3 lg:gap-4 md:gap-3 gap-4 p-4  grid-cols-1">
      
      <div id="box" className="w-[250px]   bg-white text-center space-y-1 rounded-lg shadow-lg hover:shadow-md transition duration-300 border-t-2 border-t-gray-300">
        <img className="lg:ml-11 p-1 border-2 border-red-500 border-dashed rounded-full " src="https://gramentheme.com/html/fresheat/assets/img/food-items/item1_3.png" alt="" />
            <h3 className=" font-semibold text-xl">Chicken Fried Rice</h3>
            <p>The register fee</p>
            <span className="text-red-600 font-semibold">20.66$</span>
        </div>


        <div id="box" className="w-[250px] bg-white text-center space-y-1 rounded-lg shadow-lg hover:shadow-md transition duration-300 border-t-2 border-t-gray-300">
        <img className="ml-11 p-1 border-2 border-red-500 border-dashed rounded-full " src="https://gramentheme.com/html/fresheat/assets/img/food-items/item1_1.png" alt="" />
            <h3 className=" font-semibold text-xl">Chicken pizza</h3>
            <p>The register fee</p>
            <span className="text-red-600 font-semibold">20.66$</span>
        </div>

        <div id="box" className="w-[250px] bg-white text-center space-y-1 rounded-lg shadow-lg hover:shadow-md transition duration-300 border-t-2 border-t-gray-300">
        <img className="ml-11 p-1 border-2 border-red-500 border-dashed rounded-full " src="https://gramentheme.com/html/fresheat/assets/img/food-items/item1_4.png" alt="" />
            <h3 className=" font-semibold text-xl">Grilled Chicken</h3>
            <p>The register fee</p>
            <span className="text-red-600 font-semibold">20.66$</span>
        </div>

        <div id="box" className="w-[250px] bg-white text-center space-y-1 rounded-lg shadow-lg hover:shadow-md transition duration-300 border-t-2 border-t-gray-300">
        <img className="ml-11 p-1 border-2 border-red-500 border-dashed rounded-full " src="https://gramentheme.com/html/fresheat/assets/img/food-items/item1_2.png" alt="" />
            <h3 className=" font-semibold text-xl"> Egg and Cucumber</h3>
            <p>The register fee</p>
            <span className="text-red-600 font-semibold">20.66$</span>
        </div>
    </div>
    </>
}
export default Food