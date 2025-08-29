function Pizza (){
    return <>
    <div className=" sm:flex justify-between s:px-7 px-1  mt-14 sm:h-96 h-screen bg-[url('https://i.pinimg.com/736x/82/83/f3/8283f33104b5b61b844f487bfe770b01.jpg')]">
        <div className="pt-28 text-white space-y-5">
            <h1 className="text-red-600 sm:text-2xl text-xl  font-semibold">WELCOME FRESHEAT</h1>
            <h1 className="text-4xl font-semibold">TODAY SPACIAL FOOD </h1>
            <h1 className="text-orange-500 text-3xl font-semibold ">limits Time Offer</h1>
            <button className="bg-red-600 text-white px-9 py-3 hover:bg-orange-500 ">ORDER NOW  <i className="fa-solid fa-arrow-right bg-white text-red-500"></i></button>
        </div>
        <div className="pt-16">
        <img className="w-[600px]" src="https://gramentheme.com/html/fresheat/assets/img/cta/ctaThumb1_1.png" alt="" />

        </div>
    </div>
    </>

}
export default Pizza