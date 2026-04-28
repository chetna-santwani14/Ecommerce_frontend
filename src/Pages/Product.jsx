import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { useEffect,useState } from 'react';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {
  const {productId}=useParams();
  const {products,currency,addToCart}=useContext(ShopContext)
  const [productData,setProductData]=useState(false);
  const [image,setImage]=useState('');
  const [size,setSize]=useState('');
  const fetchproductData=async ()=>{
    products.map((item)=>{
      if(item._id===productId){
          setProductData(item)
          setImage(item.image[0]);
          console.log(item);
          return null;
      }
    
    })
  } 
  useEffect(()=>{
    fetchproductData();
  },[productId,products]) 

return productData?(<div className='border-gray-200 border-t-2 pt-2  transition-opacity ease-in duration-500 opacity-100'>
  {/* product data */}
  <div className=' flex flex-col gap-12 sm:gap-12  sm:flex-row mt-5 '>
{/*   product Images */}
  <div className='flex flex-1 flex-col-reverse gap-3 sm:flex-row'>

  <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:max-h-[400px]'>
       {
    productData.image.map((item,index)=>(
    <img onClick={()=>setImage(item)}src={item} key={index} alt=""className='w-[24%]  sm:w-full sm:mb-3 flex-shrink h-25 object-cover cursor-pointer ' />
  ))
  }
  </div>
  {/* Right side image */}
  <div className=' max-w-[50%] sm:max-h-[400px]'>
    <img src={image} className='w-full ' alt="" />
  </div> 
  {/* Product Info */}
  <div className='flex-1'>
    <h1 className='text-2xl mt-2 font-medium'>{productData.name}</h1>
    <div className='items-center flex gap-1 mt-0.5'>
      <img src={assets.star_icon} alt="" className="w-3" />
      <img src={assets.star_icon} alt="" className="w-3" />
      <img src={assets.star_icon} alt="" className="w-3" />
      <img src={assets.star_icon} alt="" className="w-3" />
      <img src={assets.star_dull_icon} alt="" className="w-3" />
      <p className='pl-3'>(122)</p>
    </div>
    
      <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
    <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>
    <div className="flex flex-col gap-4 my-5 ">
     <p className=''>Select Size</p>
     <div className='flex gap-2 '>
      
      {
        productData.sizes.map((item,index)=>(
          <button onClick={()=>setSize(item)} className={`bg-gray-100 py-2 px-4 cursor-pointer ${item===size?' border border-orange-500':''}`} key={index}>{item}</button>
        ))
      }

     </div>
     <button className='bg-black text-sm text-white px-8 py-3 mt-5 active:bg-gray-700 w-fit ' onClick={()=>addToCart(productData._id,size)}>ADD TO CART</button>
    
    <hr className='sm:w-4/5 mt-8'/>
    <div className="flex flex-col mt-2 gap-1 text-gray-500 text-sm">
      <p>100% Original product.</p>
      <p>Cash on delivery is available on this product.</p>
      <p>Easy return and exchange policy within 7 days.</p>
    </div>
    </div>   
  </div>
 
</div>
    </div>   
    {/* Description & Reviews Section  */}
<div className='mt-10'>
      <div className='flex'>
        <b className="border border-gray-200 text-sm px-5 py-3">Description</b>
        <p className="border border-gray-200 text-sm px-5 py-3">Review(122)</p>
      </div>
      <div className="flex flex-col text-gray-500 border border-gray-200 gap-4 p-6 text-sm">
        <p>An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses and individuals can showcase their products, interact with customers, and conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenience, accessibility, and the global reach they offer.</p>
        <p>E-commerce websites typically display products or services along with detailed descriptions, images, prices, and any available variations (e.g., sizes, colors). Each product usually has its own dedicated page with relevant information.</p>
      </div>
    
</div>
  {/* RELATED PRODUCTS  */}
 
      <RelatedProducts category={productData.category} subCategory={productData.subCategory}/>
  </div>

) : null;

};

export default Product;