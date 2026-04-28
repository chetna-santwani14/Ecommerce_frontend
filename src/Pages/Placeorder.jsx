import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import NewsLetter from '../components/NewsLetter'
import { ShopContext } from '../context/ShopContext'

const Placeorder = () => {
  const { navigate } = useContext(ShopContext);
  const [method, setMethod] = useState('cod');

  return (
    <div className='border-t pt-5 sm:pt-14 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <div className='flex flex-col sm:flex-row justify-between gap-4 sm:gap-8'>
        {/* Left side - Delivery Information */}
        <div className='w-full sm:w-1/2'>
          <div className='text-xl sm:text-2xl my-3'>
            <Title text1={"DELIVERY"} text2={"INFORMATION"} />
          </div>
          
          <div className='flex flex-col gap-3'>
            <div className='flex gap-3'>
              <input 
                type="text" 
                placeholder='First name'
                className='border border-gray-300 rounded py-1.5 px-3.5 w-1/2'
              />
              <input 
                type="text" 
                placeholder='Last name'
                className='border border-gray-300 rounded py-1.5 px-3.5 w-1/2'
              />
            </div>

            <input 
              type="email" 
              placeholder='Email address'
              className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
            />

            <input 
              type="text" 
              placeholder='Street'
              className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
            />

            <div className='flex gap-3'>
              <input 
                type="text" 
                placeholder='City'
                className='border border-gray-300 rounded py-1.5 px-3.5 w-1/2'
              />
              <input 
                type="text" 
                placeholder='State'
                className='border border-gray-300 rounded py-1.5 px-3.5 w-1/2'
              />
            </div>

            <div className='flex gap-3'>
              <input 
                type="text" 
                placeholder='Zip code'
                className='border border-gray-300 rounded py-1.5 px-3.5 w-1/2'
              />
              <input 
                type="text" 
                placeholder='Country'
                className='border border-gray-300 rounded py-1.5 px-3.5 w-1/2'
              />
            </div>

            <input 
              type="text" 
              placeholder='Phone'
              className='border border-gray-300 rounded py-1.5 px-3.5 w-full'
            />
          </div>
        </div>

        {/* Right side - Order Summary */}
        <div className='w-full sm:w-1/2'>
          <div className='w-full'>
            <CartTotal />
          </div>

          <div className='mt-12'>
            <div className='text-xl sm:text-2xl my-3'>
              <Title text1={"PAYMENT"} text2={"METHOD"} />
            </div>

            {/* Payment Methods */}
            <div className='flex flex-col gap-3 lg:flex-row'>
              {/* Stripe */}
              <div 
                onClick={() => setMethod('stripe')}
                className='flex items-center gap-3 border p-2 px-3 cursor-pointer'
              >
                <p className={`min-w-3.5 h-3.5 border border-gray-300 rounded-full ${method === 'stripe' ? 'bg-green-400' : ''}`}></p>
                <img src={assets.stripe_logo} className='h-6 mx-4' alt="" />
              </div>

              {/* Razorpay */}
              <div 
                onClick={() => setMethod('razorpay')}
                className='flex items-center gap-3 border p-2 px-3 cursor-pointer'
              >
                <p className={`min-w-3.5 h-3.5 border border-gray-300 rounded-full ${method === 'razorpay' ? 'bg-green-400' : ''}`}></p>
                <img src={assets.razorpay_logo} className='h-6 mx-4' alt="" />
              </div>

              {/* COD (Cash on Delivery) */}
              <div 
                onClick={() => setMethod('cod')}
                className='flex items-center gap-3 border p-2 px-3 cursor-pointer'
              >
                <p className={`min-w-3.5 h-3.5 border border-gray-300 rounded-full ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
                <p className='text-gray-400 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
              </div>
            </div>

            <div className='w-full text-end mt-8'>
              <button className='bg-black text-white px-16 py-3 text-sm' onClick={()=>navigate('/orders')}>PLACE ORDER</button>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className='mt-20'>
        <NewsLetter />
      </div>
    </div>
  )
}

export default Placeorder
