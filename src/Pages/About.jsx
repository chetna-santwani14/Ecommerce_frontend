import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetter from '../components/NewsLetter'

const About = () => {
  return (
    <div className=''>

     <div className=" border-t py-10 text-center text-2xl">
         <Title text1={'ABOUT'} text2={'US'} />
     </div>
    
     <div className='flex flex-col sm:flex-row gap-8 items-center '>
      <img src={assets.about_img} className ='w-full sm:w-1/2'alt="" />
      <div className ='w-full sm:w-1/2 text-gray-700 space-y-4 text-justify' >
        <p className="">Forever was born out of a passion for innovation and a desire to revolutionize the way people shop online. Our journey began with a simple idea: to provide a platform where customers can easily discover, explore, and purchase a wide range of products from the comfort of their homes..</p>
        <p className=''>Since our inception, we've worked tirelessly to curate a diverse selection of high-quality products that cater to every taste and preference. From fashion and beauty to electronics and home essentials, we offer an extensive collection sourced from trusted brands and suppliers..</p>
        
        
        <h3 className='font-semibold text-lg'>Our Mission</h3>
        <p className=''>Our mission at Forever is to empower customers with choice, convenience, and confidence. We're dedicated to providing a seamless shopping experience that exceeds expectations, from browsing and ordering to delivery and beyond.</p>
      </div>
     </div>

      <div className="my-10 text-xl">
        <Title text1={'WHY'} text2={'CHOOSE US?'} />
      </div>
      <div className="flex flex-col sm:flex-row w-full min-h-[300px]">
        <div className='border flex flex-col gap-5 border-gray-300 p-10 text-justify items-center justify-center'>
          <h3 className='font-semibold'>Quality Assurance:</h3>
          <p className='text-sm text-gray-500 w-2/3'>
            We meticulously select and vet each product to ensure it meets our stringent quality standards.
          </p>
        </div>
        <div className='border flex flex-col gap-5 border-gray-300 p-10 text-justify items-center justify-center'>
          <h3 className='font-semibold'>Convenience:</h3>
          <p className='text-sm text-gray-500 w-2/3'>
            With our user-friendly interface and hassle-free ordering process, shopping has never been easier.
          </p>
        </div>
        <div className='border flex flex-col gap-5 border-gray-300 p-10 text-justify items-center justify-center'>
          <h3 className='font-semibold'>Exceptional Customer Service:</h3>
          <p className='text-sm text-gray-500 w-2/3'>
            Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority
          </p>
        </div>
      </div>
      <div className='mt-10 flex-1 justify-center '> {/* Reduced margin-top */}
        <NewsLetter />
      </div>
    </div>
  )
}

export default About
