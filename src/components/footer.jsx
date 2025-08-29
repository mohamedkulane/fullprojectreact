export default function Footer() {
  return <>
  <div className="-mb-10">
    <footer className="bg-[#07121c] text-white py-12 px-6 md:px-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand Info */}
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <span className="text-orange-500">──</span> FRESHEAT
          </h1>
          <p className="text-gray-300 mt-4 text-sm leading-relaxed">
            Phasellus ultricies aliquam volutpat ullamcorper laoreet neque,
            a lacinia curabitur lacinia mollis
          </p>
          {/* Socials */}
          <div className="flex gap-4 mt-6 sm:ml-0 ml-12">
            <a
              href="#"
              className="p-2 border border-gray-600 hover:border-orange-500"
            >
              <i className="fab fa-facebook-f"></i>
            </a>
            <a
              href="#"
              className="p-2 border border-gray-600 hover:border-orange-500"
            >
              <i className="fab fa-twitter"></i>
            </a>
            <a
              href="#"
              className="p-2 border border-gray-600 hover:border-orange-500"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a
              href="#"
              className="p-2 border border-gray-600 hover:border-orange-500"
            >
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-4 relative sm:text-left text-center ">
            Quick Links
            <div className="w-10 h-0.5 bg-orange-500 mt-1 sm:ml-0 ml-[6rem]"></div>
          </h2>
          <ul className=" gap-2 sm:block grid grid-cols-2 ">
            {["About Us", "Our Gallery", "Our Blogs", "FAQ’S", "Contact Us"].map(
              (item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 hover:text-orange-500 cursor-pointer"
                >
                  <i className="fa-solid fa-angles-right text-orange-500"></i>
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* Our Menu */}
        <div>
          <h2 className="text-xl font-semibold mb-4 relative text-center sm:text-left">
            Our Menu
            <div className="w-10 h-0.5 bg-orange-500 mt-1 sm:ml-0 ml-[6rem]"></div>
          </h2>
          <ul className="sm:block grid grid-cols-2 gap-3">
            {[
              "Burger King",
              "Pizza King",
              "Fresh Food",
              "Vegetable",
              "Desserts",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-2 hover:text-orange-500 cursor-pointer"
              >
                <i className="fa-solid fa-angles-right text-orange-500"></i>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h2 className="text-xl font-semibold mb-4 relative text-center sm:text-left">
            Contact Us
            <div className="w-10 h-0.5 bg-orange-500 mt-1 sm:ml-0 ml-[6rem]"></div>
          </h2>
          <p className="text-gray-300 text-sm mb-2 sm:ml-0 ml-12">
            Monday – Friday:{" "}
            <span className="text-orange-500">8am – 4pm</span>
          </p>
          <p className="text-gray-300 text-sm mb-4 sm:ml-0 ml-12">
            Saturday: <span className="text-orange-500">8am – 12am</span>
          </p>

          {/* Newsletter */}
          <div className="flex items-center bg-white rounded-lg overflow-hidden">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-3 py-2 text-black outline-none"
            />
            <button className="bg-orange-500 text-white px-4 py-2">
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>

          {/* Privacy */}
          <div className="flex items-center mt-4 text-sm text-gray-300">
            <input type="checkbox" className="mr-2" />
            <span>
              I agree to the{" "}
              <a href="#" className="text-orange-500 underline">
                Privacy Policy
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* Scroll to Top */}
      <div className="mt-10 flex justify-end">
        <button className="bg-orange-500 p-3 rounded-lg">
          <i className="fa-solid fa-arrow-up"></i>
        </button>
      </div>
    </footer>
        <footer className="relative bg-red-600 text-white py-4 sm:px-8 px-4 flex justify-between items-center">
      {/* Copyright */}
      <p className="text-sm">
        © All Copyright 2024 by <span className="font-semibold">FreshEat</span>
      </p>

      {/* Links */}
      <div className="flex sm:gap-4 gap-2">
        <button className="border border-white rounded-md px-4 py-1 text-sm hover:bg-white hover:text-red-600 transition">
          Terms & Condition
        </button>
        <button className="border border-white rounded-md px-4 py-1 text-sm hover:bg-white hover:text-red-600 transition">
          Privacy Policy
        </button>
      </div>
  
    </footer>
    
    </div>
  </>
}
