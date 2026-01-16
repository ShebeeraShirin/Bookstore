import React, { useState } from 'react'
import Header from '../Components/Header'
import { FaEye } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { CiCamera } from "react-icons/ci";

import { IoChevronBackCircleSharp } from "react-icons/io5";
import { Modal, ModalBody, ModalHeader } from "flowbite-react";

function ViewBook() {
  const [openModal, setOpenModal] = useState(false);
  return (
    <div>
      <Header/>
      <div className="md:m-10 m-5">
        <div className="border p-5 shadow border-gray-200">
          <div className="md:grid grid-cols-4 gap-x-10">
            <div className="col-span-1">
              <img className='w-full' src="img" alt="book" />
            </div>
            <div className="col-span-3">
              <div className="flex justify-between mt-5 md:mt-0">
                <h1 className="text-xl font-bold">title</h1>
                <button onClick={() => setOpenModal(true)} className='text-gray-400'><FaEye /></button>
              </div>
              <p className="my-3 text-blue-700">- author</p>
              <div className="md:grid grid-cols-3 gap-5 my-10">
                <p className="font-bold">Publisher : publisher</p>
                <p className="font-bold">Language : Language</p>
                <p className="font-bold">No. of Pages : noOfPages</p>
                <p className="font-bold">Seller Mail : usermail</p>
                <p className="font-bold">Real Price : $444</p>
                <p className="font-bold">ISBN : isbn</p>
                <p className="font-bold">Category : category</p>
              </div>
              <div className="md:my-10 my-4">
                <p className="font-bold text-lg">abstract</p>

              </div>
              <div className="flex justify-end">
                <Link to={'/all-books'} className='bg-blue-900 text-white p-2 rounded'><IoChevronBackCircleSharp className='me-3' />Back</Link>
                <button className='bg-green-900 text-white p-2 ms-5 rounded'>Buy $888</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* modal */}

      <Modal show={openModal} onClose={() => setOpenModal(false)}>
        <ModalHeader>Books Image</ModalHeader>
        <ModalBody>
          <div>
          <div className="space-y-6">
            <p className="text-blue-600">
              <CiCamera className='me-2'/>
              camera click of the book in the hand of seller
            </p>
            </div>
            <div className="md:flex flex-wrap my-4 overflow-y-auto">
              {/* duplicate images */}
              <img width={'250px'} height={'250px'} src="https://99designs-blog.imgix.net/blog/wp-content/uploads/2017/02/attachment_80004080-e1488217702832.jpg?auto=format&q=60&fit=max&w=930" alt="book images" className="mx-2 md:mb-0 mb-2" />
            </div>

            
          </div>
        </ModalBody>
        
      </Modal>
      
    </div>
  )
}

export default ViewBook
