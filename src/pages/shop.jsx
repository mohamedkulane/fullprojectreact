import { useState } from "react";
import img from "../assets/grid.svg";
import Products from "../components/products";
import FOODS from "../components/mainfood";
import DRINKS from "../components/drinks";
import PIZZAS from "../components/pizza";
import SALADS from "../components/salat";

export default function Shop() {
  const [Tab, setTab] = useState("All");
  const [search, setSearch] = useState("");

  // Filtering logic
  const maindata = FOODS.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );
  const drinks = DRINKS.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );
  const pizza = PIZZAS.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );
  const salat = SALADS.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Banner Section */}
      <div
        style={{
          backgroundImage: `url(https://i.pinimg.com/736x/b3/37/2d/b3372d4bd8515bfeb7cfe8fc203fed74.jpg)`,
        }}
        className="w-full h-screen bg-cover bg-center relative z-0"
      >
        <div className="w-full h-screen inset-0 absolute bg-gradient-to-b from-black/80 to-black z-0"></div>
        <div className="w-full h-screen inset-0 absolute bg-gradient-to-r from-black/25 to-black/25 z-0"></div>
        <div className="pt-[12rem] text-center text-white z-10 relative">
          <h1 className="text-5xl font-bold">Shop Page</h1>
          <h2 className="text-2xl mt-6">
            Home/<span className="text-red-600">Shop</span>
          </h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-orange-50 h-auto pt-40 pb-32">
        {/* Top Section */}
        <div className="sm:flex block justify-between px-6">
          <div className="lg:flex block md:block gap-5">
            {/* Search Box */}
            <div className="lg:w-[280px] w-full md:w-[500px] md:ml-[6rem] lg:ml-0 rounded-lg h-52 bg-white p-3 z-0">
              <h1 className="text-4xl font-semibold">Search</h1>
              <hr className="border-2 border-red-600 w-40 rounded-md mt-2" />
              <div className="relative z-10">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-orange-50 pl-2 mt-12 py-3 rounded-lg outline-none focus:border-2 focus:border-red-600"
                  type="text"
                  placeholder="Search here"
                />
                <i className="fa-solid fa-search absolute top-14 text-gray-400 text-2xl right-2"></i>
              </div>
            </div>

            {/* Results Count */}
            <div>
              <h1 className="mt-2 lg:text-xl md:text-3xl md:ml-32 lg:ml-0 ml-6 text-xl">Showing 1 - 12 of 30 Results</h1>
            </div>
          </div>

          {/* Grid/List Toggle */}
          <div className="lg:flex md:hidden hidden gap-3">
            <img className="w-[26px] sm:-mt-40 mt-0" src={img} alt="" />
            <i className="fa-solid fa-list text-3xl hover:text-red-600 mt-1.5"></i>
          </div>
        </div>

        {/* Content Section */}
        <div className="mt-12 ml-1 lg:flex block md:block">
          {/* Sidebar */}
          <div>
            {/* Categories */}
            <div className="lg:w-[250px] w-full md:w-full rounded-lg lg:h-72 h-52 lg:ml-6 ml-0 bg-white p-3 z-0">
              <h1 className="text-4xl font-serif">Categories</h1>
              <hr className="border-[2px] border-red-600 w-40 rounded-md mt-1" />
              <div className="flex flex-wrap mt-6 gap-2 space-y-2 items-center">
                <div className="w-32 h-9 text-center rounded-sm pt-1 bg-orange-50">
                  <h1
                    onClick={() => setTab("All")}
                    className={`text-2xl font-serif ${
                      Tab === "All"
                        ? "border-b-4 border-red-600 rounded-lg"
                        : "border-transparent"
                    }`}
                  >
                    All
                  </h1>
                </div>
                <div className="w-32 h-9 text-center rounded-sm pt-1 bg-orange-50">
                  <h1
                    onClick={() => setTab("Drinks")}
                    className={`text-2xl font-serif ${
                      Tab === "Drinks"
                        ? "border-b-4 border-red-600 rounded-lg"
                        : "border-transparent"
                    }`}
                  >
                    Drinks
                  </h1>
                </div>
                <div className="w-20 h-9 text-center rounded-sm pt-1 bg-orange-50">
                  <h1
                    onClick={() => setTab("Pizza")}
                    className={`text-2xl font-serif ${
                      Tab === "Pizza"
                        ? "border-b-4 border-red-600 rounded-lg"
                        : "border-transparent"
                    }`}
                  >
                    Pizza
                  </h1>
                </div>
                <div className="w-40 ml-9 h-9 text-center rounded-sm pt-1 bg-orange-50">
                  <h1
                    onClick={() => setTab("Salat")}
                    className={`text-2xl font-serif ${
                      Tab === "Salat"
                        ? "border-b-4 border-red-600 rounded-lg"
                        : "border-transparent"
                    }`}
                  >
                    Salat
                  </h1>
                </div>
              </div>
            </div>

            {/* Filter by Price */}
            <div className="lg:w-72 md:w-full h-auto bg-white text-black rounded-lg p-2 mt-6 sm:ml-2 ml-1 space-y-10 pb-6">
              <h1 className="text-xl font-semibold">Filtered BY Price</h1>

              {[
                {
                  img: "https://gramentheme.com/html/fresheat/assets/img/shop/recentThumb1_1.png",
                  title: "roti with beef",
                  price: "$22.2",
                },
                {
                  img: "https://gramentheme.com/html/fresheat/assets/img/shop/recentThumb1_2.png",
                  title: "Fast Food Combo",
                  price: "$28.2",
                },
                {
                  img: "https://gramentheme.com/html/fresheat/assets/img/shop/recentThumb1_3.png",
                  title: "divicious Salad",
                  price: "$65",
                },
                {
                  img: "https://gramentheme.com/html/fresheat/assets/img/shop/recentThumb1_4.png",
                  title: "Chiness Pasta",
                  price: "$45.2",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 rounded-md border-[2px] p-2 border-gray-100 hover:border-2 hover:border-red-600 hover:text-red-600"
                >
                  <img src={item.img} alt={item.title} />
                  <div>
                    <h1 className="font-semibold text-xl">{item.title}</h1>
                    <div className="flex gap-2 text-yellow-300">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star text-gray-200"></i>
                    </div>
                    <h1 className="text-2xl font-bold text-red-600">
                      {item.price}
                    </h1>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div>
            {Tab === "All" && (
              <div className="grid lg:grid-cols-3 md:grid-cols-3 grid-cols-1 gap-3  p-3">
                {maindata.map((items, i) => (
                  <Products key={i} main={items} />
                ))}
              </div>
            )}
            {Tab === "Drinks" && (
              <div className="grid lg:grid-cols-3 md:grid-cols-3 grid-cols-1 gap-3 p-4">
                {drinks.map((items, i) => (
                  <Products key={i} main={items} />
                ))}
              </div>
            )}
            {Tab === "Pizza" && (
              <div className="grid sm:grid-cols-3 grid-cols-1 gap-3 p-4">
                {pizza.map((items, i) => (
                  <Products key={i} main={items} />
                ))}
              </div>
            )}
            {Tab === "Salat" && (
              <div className="grid sm:grid-cols-3 grid-cols-1 gap-3 p-4">
                {salat.map((items, i) => (
                  <Products key={i} main={items} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
