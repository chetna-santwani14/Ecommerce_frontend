import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import { useLocation } from 'react-router-dom';
const Search = () => {
  const {searchText,setSearchText,showSearch,setShowSearch}=useContext(ShopContext);
  const [show,setShow]=useState(false);
  const location=useLocation()
  useEffect(()=>{
      if (showSearch && location.pathname.includes('collection'))
      {
          setShow(true);
      }
      else{
        setShow(false);
      }
  },[location,showSearch]);
  
  
  return show && showSearch ? (
    
    <div className='border-t border-b bg-gray-50 text-center '>
      <div className='inline-flex items-center justify-center my-5 border border-gray-400 px-5 py-2 rounded-full w-3/4 sm:w-1/2  '>
        <input value={searchText} type='text'placeholder='Search' onChange={(e)=>setSearchText(e.target.value)} className='flex-1 outline-none bg-inherit text-sm' />
        <img src={assets.search_icon} className='w-4 ' alt="" />
      </div>
      <img onClick ={()=>setShowSearch(false)} src={assets.cross_icon} className='inline w-3 cursor-pointer ml-2' alt="" />
    </div>
  ) : null;
}

export default Search
