// import { User, Tag } from "lucide-react";
export default function Blog(){
    return <>
    
      <div style={{backgroundImage:`url(https://i.pinimg.com/736x/b3/37/2d/b3372d4bd8515bfeb7cfe8fc203fed74.jpg)`}} className="w-full h-screen  bg-cover bg-center relative z-0">
            <div className="w-full h-screen inset-0 absolute bg-gradient-to-b from-black/80 to-black z-0"></div>
            <div className="w-full h-screen inset-0 absolute bg-gradient-to-r from-black/25 to-black/25 z-0"></div>
            <div className="pt-[12rem] text-center text-white z-10 relative ">
                <h1 className="text-5xl font-bold">Blog Page</h1>
                <h2 className="text-2xl mt-6">Home/<span className="text-red-600">Blog</span></h2>
            </div>
    </div>

    <div className="grid md:grid-cols-3 gap-6 p-6 mt-10">
      {/* Card 1 */}
      <div className="overflow-hidden rounded-2xl shadow-md bg-white">
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/blog/blogThumb1_1.jpg"
          alt="Fast Food"
          className="w-full h-60 object-cover"
        />
        <div className="p-6">
          <div className="flex items-center gap-4 text-gray-600 text-sm mb-3">
            <div className="bg-red-600 text-white text-center px-3 py-2 rounded-md">
              <p className="text-lg font-bold leading-none">15</p>
              <p className="text-xs uppercase">Dec</p>
            </div>
            <div className="flex items-center gap-2">
               <i className="fa-solid fa-user text-xl"></i><span>By Admin</span>
            </div>
            <div className="flex items-center gap-2">
              <span>Noodles</span>
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-3">
            Fast Food Frenzy A Taste Of Convenience
          </h2>
          <a href="#" className="text-red-600 font-medium flex items-center gap-1">
            Read More →
          </a>
        </div>
      </div>

      {/* Card 2 */}
      <div className="overflow-hidden rounded-2xl shadow-md bg-white">
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/blog/blogThumb1_2.jpg"
          alt="Healthy Meal"
          className="w-full h-60 object-cover"
        />
        <div className="p-6">
          <div className="flex items-center gap-4 text-gray-600 text-sm mb-3">
            <div className="bg-red-600 text-white text-center px-3 py-2 rounded-md">
              <p className="text-lg font-bold leading-none">17</p>
              <p className="text-xs uppercase">Dec</p>
            </div>
            <div className="flex items-center gap-2">
               <i className="fa-solid fa-user text-xl"></i><span>By Admin</span>
            </div>
            <div className="flex items-center gap-2">
               <span>Chicken</span>
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-3">
            Benefits Of Health And Safety Measures
          </h2>
          <a href="#" className="text-red-600 font-medium flex items-center gap-1">
            Read More →
          </a>
        </div>
      </div>

      {/* Card 3 */}
      <div className="overflow-hidden rounded-2xl shadow-md bg-white">
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/blog/blogThumb1_3.jpg"
          alt="Fast Food Mix"
          className="w-full h-60 object-cover"
        />
        <div className="p-6">
          <div className="flex items-center gap-4 text-gray-600 text-sm mb-3">
            <div className="bg-red-600 text-white text-center px-3 py-2 rounded-md">
              <p className="text-lg font-bold leading-none">25</p>
              <p className="text-xs uppercase">Dec</p>
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-user text-xl"></i><span>By Admin</span>
            </div>
            <div className="flex items-center gap-2">
             <span>Noodles</span>
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-3">
            Quick Cravings Unraveling Fast Food Delights
          </h2>
          <a href="#" className="text-red-600 font-medium flex items-center gap-1">
            Read More →
          </a>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl shadow-md bg-white">
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/blog/blogThumb1_3.jpg"
          alt="Fast Food Mix"
          className="w-full h-60 object-cover"
        />
        <div className="p-6">
          <div className="flex items-center gap-4 text-gray-600 text-sm mb-3">
            <div className="bg-red-600 text-white text-center px-3 py-2 rounded-md">
              <p className="text-lg font-bold leading-none">25</p>
              <p className="text-xs uppercase">Dec</p>
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-user text-xl"></i><span>By Admin</span>
            </div>
            <div className="flex items-center gap-2">
             <span>Noodles</span>
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-3">
            Quick Cravings Unraveling Fast Food Delights
          </h2>
          <a href="#" className="text-red-600 font-medium flex items-center gap-1">
            Read More →
          </a>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl shadow-md bg-white">
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/blog/blogThumb1_4.jpg"
          alt="Fast Food Mix"
          className="w-full h-60 object-cover"
        />
        <div className="p-6">
          <div className="flex items-center gap-4 text-gray-600 text-sm mb-3">
            <div className="bg-red-600 text-white text-center px-3 py-2 rounded-md">
              <p className="text-lg font-bold leading-none">25</p>
              <p className="text-xs uppercase">Dec</p>
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-user text-xl"></i><span>By Admin</span>
            </div>
            <div className="flex items-center gap-2">
             <span>Noodles</span>
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-3">
            Quick Cravings Unraveling Fast Food Delights
          </h2>
          <a href="#" className="text-red-600 font-medium flex items-center gap-1">
            Read More →
          </a>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl shadow-md bg-white">
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/blog/blogThumb1_5.jpg"
          alt="Fast Food Mix"
          className="w-full h-60 object-cover"
        />
        <div className="p-6">
          <div className="flex items-center gap-4 text-gray-600 text-sm mb-3">
            <div className="bg-red-600 text-white text-center px-3 py-2 rounded-md">
              <p className="text-lg font-bold leading-none">25</p>
              <p className="text-xs uppercase">Dec</p>
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-user text-xl"></i><span>By Admin</span>
            </div>
            <div className="flex items-center gap-2">
             <span>Noodles</span>
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-3">
            Quick Cravings Unraveling Fast Food Delights
          </h2>
          <a href="#" className="text-red-600 font-medium flex items-center gap-1">
            Read More →
          </a>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl shadow-md bg-white">
        <img
          src="https://gramentheme.com/html/fresheat/assets/img/blog/blogThumb1_6.jpg"
          alt="Fast Food Mix"
          className="w-full h-60 object-cover"
        />
        <div className="p-6">
          <div className="flex items-center gap-4 text-gray-600 text-sm mb-3">
            <div className="bg-red-600 text-white text-center px-3 py-2 rounded-md">
              <p className="text-lg font-bold leading-none">25</p>
              <p className="text-xs uppercase">Dec</p>
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-user text-xl"></i><span>By Admin</span>
            </div>
            <div className="flex items-center gap-2">
             <span>Noodles</span>
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-3">
            Quick Cravings Unraveling Fast Food Delights
          </h2>
          <a href="#" className="text-red-600 font-medium flex items-center gap-1">
            Read More →
          </a>
        </div>
      </div>
    </div>

    
    </>
}