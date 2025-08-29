function Fresh (){
    return <>
    <div className=" sm:flex  justify-between  px-7 h-screen text-white bg-[url('https://i.pinimg.com/736x/49/05/d2/4905d212e623698a938d9b02301613dd.jpg')] bg-cover bg-center relative w-full ">
    <div className="w-full h-screen inset-0 absolute bg-gradient-to-r from-black/30 to-black/35 z-0 "></div>
    <div className="w-full h-screen inset-0 absolute bg-gradient-to-b from-black/30 to-black/35 z-0 "></div>
       <div className="pt-[2%] sm:z-10 z-30" >
          <img  src="https://gramentheme.com/html/fresheat/assets/img/shape/bannerShape1_1.svg" alt="" />
          <h1 className=" sm:text-3xl  text-orange-500 font-semibold">WELCOME FRESH EAT</h1>
          <h1 className="sm:text-[4.3em] text-[2.5em]  font-semibold">CHICAGO DEEP PIZZA KING</h1>
          <button className="bg-red-600 px-9 py-3 hover:bg-orange-500 whitespace-nowrap">ORDER NOW  <i className="fa-solid fa-arrow-right bg-white text-red-500"></i></button>
       </div>

       <div className="pt-11">
        <img className="w-[800px]"  src="https://gramentheme.com/html/fresheat/assets/img/banner/bannerThumb1_2.png" alt="" />
        <img src="https://gramentheme.com/html/fresheat/assets/img/shape/bannerShape1_3.svg" alt="" />
       </div>
    </div>
    </>
}
export default Fresh