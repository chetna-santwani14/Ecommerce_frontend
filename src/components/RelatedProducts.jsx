import React, { useContext, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useEffect } from 'react'
import Title from './Title'
import ProductItem from './ProductItem'
const RelatedProducts = ({category,subCategory}) => {
  const {products} =useContext(ShopContext)
  const [related,setRelated]=useState([]);
  useEffect(()=>{
        if (products.length>0)
        {
            let productCopy=products.slice()
            productCopy=productCopy.filter((item)=>item.category===category);
            productCopy=productCopy.filter((item)=>item.subCategory===subCategory);
            console.log(productCopy.slice(5));
            setRelated(productCopy.slice(0,5))
        }
  },[products])
    return (
    <div className='my-24'>
     <div className="text-center py-2 text-3xl">
        <Title text1={'RELATED'} text2={'PRODUCTS'}/>
        <div className='grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 gap-y-6'>
            {
                  related.map((item,index)=>(
                 <ProductItem key={index} id={item._id} price={item.price} name={item.name} image={item.image} />
                  )

            )
            }
          

        </div>
     </div>
    </div>
  )
}

export default RelatedProducts
