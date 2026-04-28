import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsLetter from "../components/NewsLetter";

const Contact = () => {
  return (
    <div>
      <div className="text-center flex-1 text-2xl">
        <Title text1={"CONTACT"} text2={"US"} />
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-10 mx-5">
        <img
          src={assets.contact_img}
          className="w-full sm:w-1/2 mt-10"
          alt=""
        />

        <div className="w-full sm:w-1/2 text-justify flex flex-col text-gray-500 space-y-5 ">
          <p className="text-2xl font-semibold text-gray-700">Our Store</p>
          <p className="">
            54709 Willms Station
            <p>Suite 350, Washington, USA</p>
          </p>
          <p>
            Tel: (415) 555-0132
            <p> Email: admin@forever.com</p>
          </p>
          <p className="text-gray-700 text-2xl font-semibold">
            Career at Forever
          </p>
          <p>Learn more about our teams and job openings.</p>
          <p>
            <button className="bg-white text-black px-6 py-4 border border-gray-300 hover:bg-black hover:text-white transition duration-300 w-fit cursor-pointer">
              Explore Jobs
            </button>
          </p>
        </div>
        
      </div>
      <p className=" mt-[60px]">  <NewsLetter/></p>
    </div>
  );
};

export default Contact;
