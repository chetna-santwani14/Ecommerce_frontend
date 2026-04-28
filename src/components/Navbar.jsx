import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { toast } from 'react-toastify'
const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const { setShowSearch, getCartCount, token, setToken, navigate, setCartItems } = useContext(ShopContext);
  const logOut = () => {
    localStorage.removeItem('token')
    setToken('')
    setCartItems({})
    navigate('/login')
    toast("Logged out")
  }
  return (
    <div className="flex items-center justify-between py-5 font-medium">
      <Link to='/'><img src={assets.logo} className='w-36' alt="" /></Link>
      <ul className="hidden sm:flex gap-5 text-sm text-gray-700">

        <NavLink to='/' className='flex flex-col items-center gap-1'>
          <p>HOME</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink to='/collection' className='flex flex-col items-center gap-1'>
          <p>COLLECTION</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink to='/about' className='flex flex-col items-center gap-1'>
          <p>ABOUT</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink to='/contact' className='flex flex-col items-center gap-1'>
          <p>CONTACT</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
      </ul>
      <div className="flex items-center gap-6">
        <img src={assets.search_icon} onClick={() => setShowSearch(true)} className='w-5 cursor-pointer' alt="" />
        <div className="group relative">
          <img onClick={() => token ? null : navigate('/login')} src={assets.profile_icon} className='w-5 min-w-5'
            alt="" />
          {/* Dropdown menu */}
          {
            token && <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4 ">
              <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded">
                <p className="hover:text-black cursor-pointer ">My Profile</p>
                <p onClick={()=>navigate('/orders')} className="hover:text-black cursor-pointer ">Orders</p>
                <p onClick={logOut} className="hover:text-black cursor-pointer ">Logout</p>

              </div>
              </div> 
        }


                    
        </div>
        <Link to='/cart' className="relative">
          <img src={assets.cart_icon} className='w-5 min-w-5' alt="" />
          <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">{getCartCount()}</p>
        </Link>
        <img onClick={() => setVisible(true)} src={assets.menu_icon} alt="" className="w-5 sm:hidden " />
      </div>

      {/* sidebar for small screens  */}
      <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>

        <div className="flex flex-col text-gray-600">
          <div className="flex item-center gap-4 p-3  cursor-pointer" onClick={() => setVisible(false)}>
            <img src={assets.dropdown_icon} alt="" className="h-4 rotate-180" />
            <p>Back</p>
          </div>
          <NavLink className='border-2 p-2 rounded cursor-pointer ' onClick={() => setVisible(false)} to='/'>HOME</NavLink>
          <NavLink className='border-2 p-2 rounded cursor-pointer ' onClick={() => setVisible(false)} to='/collection'>COLLECTION</NavLink>
          <NavLink className='border-2 p-2 rounded cursor-pointer ' onClick={() => setVisible(false)} to='/about'>ABOUT</NavLink>
          <NavLink className='border-2 p-2 rounded cursor-pointer ' onClick={() => setVisible(false)} to='/contact'>CONTACT</NavLink>
        </div>
      </div>

    </div>
  )
}

export default Navbar
