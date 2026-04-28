import React from 'react'
import { assets } from '../assets/assets'

export default function Footer() {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[2fr_1fr_1fr] gap-14 my-10 mt-40 text-sm '>
        <div><img src={assets.logo} className='w-32 mb-5'alt="" />
        <p className='w-full sm:w-2/3 text-gray-600 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod architecto suscipit Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident atque consequatur dicta deleniti, sapiente corrupti quis? Assumenda possimus in eius exercitationem laudantium!</p></div>
        <div>
            <p className='mb-5 text-xl font-medium'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery </li>
                <li>Privacy Policy</li>
            </ul>
        </div>
        <div>
            <p className='mb-5 text-xl font-medium'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+999-888-777</li>
                <li>chetnasantwani@gmail.com</li>
                <li>Instagram </li>
                <li>GitHub</li>
                </ul>
       
        
        </div> 
        
      </div>
       <div>
        <hr />
        <p className='text-center py-5 text-sm'>CopyRight 2025@ forever.com -All Rights Reserved. </p>
        </div>
      
    </div>
  )
}
