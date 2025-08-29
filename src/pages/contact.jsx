import { useState } from "react";

export default function Contact() {
  return (
    <>
      <div className="mb-32 w-full z-0">
        {/* Hero Section */}
        <div
          style={{
            backgroundImage: `url(https://i.pinimg.com/736x/b3/37/2d/b3372d4bd8515bfeb7cfe8fc203fed74.jpg)`,
          }}
          className="w-full h-[50vh] sm:h-[60vh] md:h-screen bg-cover bg-center relative z-0"
        >
          <div className="w-full h-full inset-0 absolute bg-gradient-to-b from-black/80 to-black"></div>
          <div className="w-full h-full inset-0 absolute bg-gradient-to-r from-black/25 to-black/25"></div>
          <div className="pt-[6rem] sm:pt-[8rem] md:pt-[12rem] text-center text-white relative z-10 px-4">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold">
              Contact Page
            </h1>
            <h2 className="text-base sm:text-lg md:text-2xl mt-4">
              Home/<span className="text-red-600">Contact</span>
            </h2>
          </div>
        </div>

        {/* Info Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 px-6">
          {/* Address Section */}
          <div className="space-y-2 bg-white shadow-lg p-4 rounded-lg text-center">
            <h3 className="text-xl sm:text-2xl text-red-600 font-semibold border-b pb-1">
              Our Address
            </h3>
            <p className="text-gray-600">4517 Washington Ave.</p>
            <p className="text-gray-600">Manchester, Kentucky</p>
            <p className="text-gray-600">39495</p>
          </div>

          {/* Email Section */}
          <div className="space-y-2 bg-white shadow-lg p-4 rounded-lg text-center">
            <h3 className="text-xl sm:text-2xl text-red-600 font-semibold border-b pb-1">
              Email
            </h3>
            <p className="text-blue-600 hover:text-blue-800 transition-colors break-words">
              <a href="mailto:Info@Example.Com">Info@Example.Com</a>
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Email us anytime for any kind of query.
            </p>
          </div>

          {/* Contact Section */}
          <div className="space-y-2 bg-white shadow-lg p-4 rounded-lg text-center">
            <h3 className="text-xl sm:text-2xl text-red-600 font-semibold border-b pb-1">
              Contact
            </h3>
            <p className="text-gray-600">
              <span className="font-medium text-red-600">Hot:</span>{" "}
              <a
                href="tel:+208-666-01112"
                className="text-blue-600 hover:text-blue-800 transition-colors"
              >
                +208-666-01112
              </a>
            </p>
            <p className="text-sm text-gray-500 mt-1">
              24/7/365 priority Live Chat and ticketing support.
            </p>
          </div>

          {/* Opening Hours Section */}
          <div className="space-y-2 bg-white shadow-lg p-4 rounded-lg text-center">
            <h3 className="text-xl sm:text-2xl text-red-600 font-semibold border-b pb-1">
              Opening Hour
            </h3>
            <p className="text-gray-600">Sunday-Fri: 9 AM – 6 PM</p>
            <p className="text-gray-600">Saturday: 9 AM – 4 PM</p>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="flex flex-col lg:flex-row items-center gap-10 mt-20 px-6">
          {/* Image */}
          <div className="flex justify-center lg:justify-start w-full lg:w-1/2">
            <img
              className="w-full max-w-lg h-auto object-contain"
              src="https://gramentheme.com/html/fresheat/assets/img/contact/contactThumb2_1.png"
              alt="Contact Illustration"
            />
          </div>

          {/* Form */}
          <div className="w-full lg:w-1/2 max-w-xl bg-white rounded-xl shadow-md overflow-hidden p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Get In Touch
            </h2>

            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Full Name Field */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your phone number"
                  />
                </div>

                {/* Subject Field */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="What is this regarding?"
                    required
                  />
                </div>

                {/* Message Field */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Write your message here...
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Type your message here..."
                    required
                  ></textarea>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition duration-300"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
