export default function About() {
  return (
    <>
      <div className="flex flex-col lg:flex-row justify-between items-center mt-16 mb-32 px-6 lg:px-16 gap-10 lg:gap-0">
        {/* Left Shape */}
        <div className="hidden lg:block bg-[url('https://gramentheme.com/html/fresheat/assets/img/shape/aboutShape1_1.png')] w-[300px] lg:w-[400px] bg-cover bg-center">
          <img
            src="https://gramentheme.com/html/fresheat/assets/img/shape/aboutShape1_3.png"
            alt=""
            className="w-full"
          />
        </div>

        {/* Text Section */}
        <div className="text-center lg:text-left flex-1 pt-10">
          <h1 className="text-orange-500 text-lg md:text-xl font-semibold flex justify-center lg:justify-start items-center gap-2">
            <i className="fa-solid fa-bell-concierge text-red-500"></i>
            About Us
            <i className="fa-solid fa-bell-concierge text-red-500"></i>
          </h1>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold mt-4">
            Variety of flavours From
          </h1>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-2">
            American cuisine
          </h1>

          <p className="max-w-md md:max-w-xl text-gray-600 mt-6 mx-auto lg:mx-0">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at layout. The point is
            established fact that...
          </p>

          <button className="bg-red-600 text-white px-6 md:px-9 py-3 hover:bg-orange-500 mt-6 rounded-md text-sm md:text-base">
            ORDER NOW{" "}
            <i className="fa-solid fa-arrow-right ml-2 bg-white text-red-500 p-1 rounded-full"></i>
          </button>
        </div>

        {/* Right Shape */}
        <div className="hidden lg:block bg-[url('https://gramentheme.com/html/fresheat/assets/img/shape/aboutShape1_4.png')] w-[300px] lg:w-[400px] bg-cover bg-center">
          <img
            src="https://gramentheme.com/html/fresheat/assets/img/shape/aboutShape1_6.png"
            alt=""
            className="w-full"
          />
        </div>
      </div>
    </>
  );
}
