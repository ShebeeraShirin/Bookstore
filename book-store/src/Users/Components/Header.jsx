import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { CiTwitter,CiUser } from 'react-icons/ci'
import { FaFacebookF, FaInstagram } from 'react-icons/fa'
import { FaBarsProgress } from "react-icons/fa6";


function Header() {
  const[listStatus,setListStatus]=useState(false)
  return (
    <>
    <div className='grid grid-cols-3 p-3'>
      {/* logo */}
      <div className='flex items-center'>
        <img width={"50px"} height={"50px"} src='https://th.bing.com/th/id/R.c82efd6b522bfab217d60c74797f9e47?rik=H08qmiukwrZfyA&riu=http%3a%2f%2fpngimg.com%2fuploads%2fbook%2fbook_PNG2115.png&ehk=IKy%2fAByBqMBKag%2bsy8y5WQv9VpYGVEitPfJPhecOevk%3d&risl=1&pid=ImgRaw&r=0' alt='logo'/>
        <h1 className='text-2xl font-bold ms-2 md:hidden'></h1>
      </div>
      {/* title */}
      <div className='md:flex justify-center items-center hidden'>
        <h1 className='text-3xl font-bold '>BOOK STORE</h1>
      </div>
      {/* login block */}
      <div className='md:flex justify-end items-center hidden'>
        <FaInstagram/>
        <CiTwitter/>
        <FaFacebookF/>
        {/* Lohin link */}
        <Link>
        <button className='border border-black flex rounded px-3 py-2 ms-3 hover:bg-black  hover:text-white'>
          <CiUser/>Login
        </button>
        </Link>
        <div className='relative inline-block text-left'>
          <button className='w-full bg-white px-3 py-2 shadow-xs hover:bg-gray-50'>
            <img width={'40px'} height={'40px'} style={{borderRadius:'50%'}} className='mx-2' src="" alt="user" />
          </button>
          <div className='absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden '>
          <div className='py-1'>
            <Link className='block px-4 py-2 text-sm text-gray-700' to={'/profile'}>Profile</Link>
            <button className='block px-4 py-2 text-sm text-gray-700'>Logout</button>
          </div>
          </div>

        </div>
      </div>
    </div>
    <nav className='w-full p-3 bg-black text-white  md:flex justify-center items-center'>
      {/* menubar & login */}
      <div className='flex justify-between items-center text-2xl md:hidden'>
        <button onClick={()=>setListStatus(!listStatus)}><FaBarsProgress className='text-white'/></button>
        {/* login link */}
        <Link to={"/login"}>
        <button className='border border-black rounded px-3 py-2 ms-3 hover:bg-black hover:text-white'>
          {" "} <CiUser/>
          Login{" "}
        </button>
        </Link>
        <div className="relative inline-block text-left">
          <button className='w-full px-3 py-2 bg-gray-500 shadow-xs hover:bg-gray-50 rounded'>
            <img width={'40px'} height={'40px'} src="https://tse4.mm.bing.net/th/id/OIP.0sgPfAro4PnEPPZNa4v8HgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="user" />


          </button>
          <div className='absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-back/5 focus:outline-hidden '>
          <div className="py-1">
            <Link className='block px-4 py-2 text-sm text-gray-700' to={'/profile'}>Profile</Link>
            <button className='block px-4 py-2 text-sm text-gray-700'>Logout</button>
          </div>
          </div>
        </div>

        

      </div>
      <ul className={listStatus?"flex flex-col":"md:flex justify-center items-center hidden"}>
        <li className='md:mx-4 mt-3 md:mt-0 '><Link to={'/'}>HOME</Link></li>
        <li className='md:mx-4 mt-3 md:mt-0 '><Link to={'/all-books'}>BOOKS</Link></li>
        <li className='md:mx-4 mt-3 md:mt-0 '><Link to={'/careers'}>CAREERS</Link></li>
        <li className='md:mx-4 mt-3 md:mt-0 '><Link to={'/contact'}>CONTACT</Link></li>
      
      </ul>
    </nav>
    </>
  )
}

export default Header
