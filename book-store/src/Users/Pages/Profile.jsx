import React, { useState } from 'react'
import Header from '../Components/Header'
import { FaCheckCircle } from "react-icons/fa";
import Edit from '../Components/Edit';

function Profile() {
  const[sellBookStatus,setSellBookStatus]=useState(true)
  const[bookStatus,setBookStatus]=useState(false)
  const[purchaseBookStatus,setPurchaseBookStatus]=useState(false)
  return (

    
    <>
      <Header />
      <div style={{ height: '200px' }} className="bg-black"></div>
      <div style={{ width: '230px', height: '230px', borderRadius: '50%', marginLeft: '70px', marginTop: '-130px' }} className="bg-white p-3">
        <img style={{ width: '200px', height: '200px', borderRadius: '50%' }} src="https://www.pngall.com/wp-content/uploads/5/Profile.png" alt="profile" />
      </div>
      <div className="md:flex justify-between px-20 mt-5">
        <div className="flex items-center">
          <h1 className="font-bold md:text-3xl text-2xl">username</h1>
          <FaCheckCircle className='text-blue-400 ms-3' />
        </div>
        <Edit />

      </div>
      <p className='md:px-20 px-5 my-5 text-justify'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsa aliquam hic excepturi, dignissimos, maiores placeat inventore minima eligendi dolorum repudiandae, accusamus libero natus repellendus nam iure possimus.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto ea unde illo fuga nesciunt, aliquid vel quis sed quo natus, minima commodi inventore itaque, deserunt veritatis eligendi error. Reprehenderit, blanditiis.</p>

        <div>
          <div className="md:px-40">
            <div className="flex justify-center items-center my-8 font-medium text-lg">
              <p onClick={()=>{setSellBookStatus(true);setBookStatus(false);setPurchaseBookStatus(false)}} className={sellBookStatus?'text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer': 'p-4 border-b border-gray-200 cursor-pointer'}>Sell Book</p>

              <p onClick={()=>{setBookStatus(true);setSellBookStatus(false);setPurchaseBookStatus(false)}} className={bookStatus?'text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer': 'p-4 border-b border-gray-200 cursor-pointer'}>Book Status</p>

              <p onClick={()=>{setPurchaseBookStatus(true);setSellBookStatus(false);setBookStatus(false);}} className={purchaseBookStatus?'text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer': 'p-4 border-b border-gray-200 cursor-pointer'}>Purchased Book History</p>
            </div>
          </div>
        </div>
        {sellBookStatus&&<div>
        <div className="p-10 my-20 mx-5 bg-gray-200">
          <div className="text-center text-3xl font-medium">Book Details</div>
          <div className="md:grid grid-cols-2 mt-10 w-full">
            <div className="px-3">
              <div className="mb-3">
                <input type="text" placeholder='Title' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className="mb-3">
                <input type="text" placeholder='author' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className="mb-3">
                <input type="text" placeholder='No. of Pages' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className="mb-3">
                <input type="text" placeholder='Image URL' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className="mb-3">
                <input type="text" placeholder='Price' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className="mb-3">
                <input type="text" placeholder='Discount Price' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className="mb-3">
                <textarea placeholder='abstract' name="" id="" rows={'5'} className='w-full p-2 rounded placeholder-gray-400 text-black bg-white '></textarea>
              </div>
            </div>
            <div className="px-3">
              <div className="mb-3">
                <input type="text" placeholder='Publisher' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className="mb-3">
                <input type="text" placeholder='Language' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className="mb-3">
                <input type="text" placeholder='ISBN' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className="mb-3">
                <input type="text" placeholder='Category' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className="mb-3 flex justify-center items-center mt-10">
                <label htmlFor="bookImage">
                  <input type="file" name="" id="bookImage" className='hidden' />

                  <img src="https://icon-library.com/images/upload-icon/upload-icon-13.jpg" width={'200px'} height={'200px'} alt="book" />
                </label>
              </div>
            </div>
          </div>

          {/* footer */}

            <div className='p-3 w-full flex md:justify-end justify-center mt-8'>
              <button className='py-2 px-3 rounded bg-gray-600 text-white hover:bg-white hover:border hover:text-black'>Reset</button>
              <button className='py-2 px-3 rounded bg-blue-900 text-white ms-3 hover:bg-white hover:border hover:text-blue-600 hover:border-blue-600'>Submit</button>
            </div>

        </div>
        
        </div>}
        {/* book status */}
        {bookStatus&&<div className="p-10 my-20 shadow rounded">
          {/* duplicate div accordign to book */}
          <div className="p-5 rounded mt-4 bg-gray-100">
            <div className="md:grid grid-cols-[3fr_1fr]">
              <div className="px-4">
                <h1 className="text-2xl">title</h1>
                <h2 className="text-2xl">author</h2>
                <h3 className="text-2xl">$ discount price</h3>
                <p className="text-justify">abstract</p>
                <div className="flex mt-3">
                  <img width={'100px'} height={'80px'} src="https://static.vecteezy.com/system/resources/previews/024/382/936/non_2x/approved-sign-with-checkmark-symbol-icon-label-stamp-green-round-design-transparent-background-free-png.png" alt="approved icon" />
                  <img width={'120px'} height={'120px'} src="https://cdn-icons-png.flaticon.com/512/6188/6188726.png" alt="sold icon" />
                </div>
              </div>
              <div className="px-4 mt-4 mf:mt-0">
                <img src="img" alt="book" className="w-full" />
                <div className="mt-4 flex justify-end">
                  <button className='py-2 px-3 rounded bg-red-700 text-white hover:bg-white hover:border hover:text-red-600 hover:border-red-600'>Delete</button>
                </div>
              </div>
            </div>

          </div>
        </div>}

        {/* purchase history */}
        {purchaseBookStatus&&<div className="p-10 my-20 shadow rounded">
          {/* duplicate div accordign to book */}
          <div className="p-5 rounded mt-4 bg-gray-100">
            <div className="md:grid grid-cols-[3fr_1fr]">
              <div className="px-4">
                <h1 className="text-2xl">title</h1>
                <h2 className="text-2xl">author</h2>
                <h3 className="text-2xl">$ discount price</h3>
                <p className="text-justify">abstract</p>
                <div className="flex mt-3">
                  <img width={'100px'} height={'80px'} src="https://static.vecteezy.com/system/resources/previews/024/382/936/non_2x/approved-sign-with-checkmark-symbol-icon-label-stamp-green-round-design-transparent-background-free-png.png" alt="approved icon" />
                  <img width={'120px'} height={'120px'} src="https://cdn-icons-png.flaticon.com/512/6188/6188726.png" alt="sold icon" />
                </div>
              </div>
              <div className="px-4 mt-4 mf:mt-0">
                <img src="img" alt="book" className="w-full" />
                
              </div>
            </div>

          </div>
        </div>}
        


    </>
  )
}

export default Profile
