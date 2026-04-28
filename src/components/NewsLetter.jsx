import React from 'react'

export default function NewsLetter() {
  const onSubmitHandler=(event)=>{
     event.preventDefault(); //to prevent page reload 
  }
  return (
    <div className=' text-center'>
        <div>
        <p className='font-medium text-2xl text-gray-800'>Subscribe now & get 20% off</p>
        <p className='text-gray-400 mt-3 '>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        </div>
        <form onSubmit={onSubmitHandler} className='flex items-center w-full sm:w-1/2 mx-auto my-6 border pl-3'>

             <input type="email" className='w-full sm:flex-1 outline-none' placeholder='Enter your email'required/>
            <button type='submit' className='bg-black text-white text-xs py-4 px-10 ml-3'>SUBSCRIBE</button>
        </form>
       
      
    </div>
  )
}
