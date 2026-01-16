import React from 'react'
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { IoIosSend } from "react-icons/io";
import Header from '../Components/Header';

function Contact() {
  return (
    <>
    <Header/>
    <div className='min-h-screen flex flex-col items-center bg-white py-10 px-4'>
      <h1 className='font-bold text-3xl'>Contact</h1>
      <p className='text-center text-gray-700 mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus culpa est quidem beatae, quae et alias similique veritatis harum doloribus adipisci, inventore aspernatur modi? Tempore minima obcaecati consectetur rerum adipisci? Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima doloremque rerum voluptatem repellat illum laudantium? Tenetur, earum, facilis consequatur doloremque commodi incidunt expedita voluptate aspernatur recusandae, esse at neque totam!</p>

      {/* contact Details */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 mb-10">
        <div className="flex flex-col items-center text-center">
          <FaLocationDot className='text-3xl mb-2' />
          <p className='font-medium'>123 Main Street, apt 4B,</p>
          <p>anytown, ca 91234</p>

        </div>
        <div className="flex flex-col items-center text-center">
          <FaPhoneAlt className='text-3xl mb-2' />
          <p className='font-medium'>+91 9876450093</p>

        </div>
        <div className="flex flex-col items-center text-center">
          <IoIosMail className='text-3xl mb-2' />
          <p className='font-medium'>bookstore@gmail.com</p>
        </div>
        

      </div>
      {/* form */}
      <div className="flex flex-col md:flex-row justify-center gap-8 w-full max-w-5xl">
        <div className="bg-gray-100 p-6 rounded-md shadow-md flex-1 w-full">
          <h2 className='text-xl font-semibold mb-4 text-center'>Send me Message</h2>
          <form className='flex flex-col gap-4'>
            <input type="text" placeholder='Name' className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400' />
            <input type="text" placeholder='Email' className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400' />
           <textarea rows="4" placeholder='Message' className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400'></textarea>
           <button type='submit' className='flex items-center justify-center bg-black text-white py-2 rounded-md hover:bg-gray-800 transition duration-200'>Send<IoIosSend/></button>
             
          </form>
        </div>
        <div className="flex-1 w-full">
          <iframe title='Google Map' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.98417242206!2d76.34009657367666!3d10.018164390088193!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080ffce877d5ef%3A0x8bef6870ad11b98!2sLuminar%20Technolab%20-%20Python%2C%20Data%20Science%2C%20AI%2C%20ASP.NET%2C%20Flutter%2C%20Software%20Testing%20Training%20Institute%20in%20Kochi!5e0!3m2!1sen!2sin!4v1762706653050!5m2!1sen!2sin"  className='w-full h-80 rounded-md border-0' loading='lazy' ></iframe>
          
        </div>
      </div>


    </div>
      
    </>
  )
}

export default Contact
