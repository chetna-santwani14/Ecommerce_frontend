import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

export default function LatestCollection() {
    const { products }=useContext(ShopContext);
    const [latestProduct,setLatestProduct]=useState([]);
    useEffect(()=>{
        setLatestProduct(products.slice(0,10));
    },[products]);
    
  return (
    <div className="my-10">
        <div className='py-9 text-center text-3xl'>
      <Title text1={"LATEST "} text2={" COLLECTIONS"}/>
      <p className='w-3/4 m-auto text-gray-600 text-xs sm:text-sm md:text-base'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sit, modi deleniti cupiditate </p>
    </div>
    {/* Rendering Products  */}

    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-col-5 gap-4 gap-y-6'>
        {latestProduct.map((item,index)=>(
            <ProductItem key={index} id={item._id} image={item.image} price={item.price} name={item.name}/>

        ))}
    </div>
    </div>
   
  )
}
