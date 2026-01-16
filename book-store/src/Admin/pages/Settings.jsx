import React from 'react'
import Adminheader from '../Components/Adminheader'
import Adminsidebar from '../Components/Adminsidebar'

function Settings() {
  return (
    <div>
      <Adminheader />
      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <Adminsidebar />

        </div>
        <div className="col-span-4">
          <h1 className="text-3xl font-bold text-center my-5">Settings</h1>
          <div className="md:grid grid-cols-2 gap-5 mx-5 items-center">
            <div>
              <p className="text-justify">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur corporis quia adipisci. Magnam quibusdam perferendis quisquam voluptate perspiciatis officia ab natus culpa, vero voluptas repellendus, molestias voluptatum dolore! Dolorum, voluptatibus.
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quo distinctio tempora nulla recusandae illo eligendi modi. Odit ipsam sapiente beatae? Inventore rem temporibus a? Sequi ipsa alias labore voluptas possimus.
              </p>
              <p className="text-justify">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur corporis quia adipisci. Magnam quibusdam perferendis quisquam voluptate perspiciatis officia ab natus culpa, vero voluptas repellendus, molestias voluptatum dolore! Dolorum, voluptatibus.
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quo distinctio tempora nulla recusandae illo eligendi modi. Odit ipsam sapiente beatae? Inventore rem temporibus a? Sequi ipsa alias labore voluptas possimus.
              </p>
            </div>
            <div className="rounded bg-blue-100 p-10 flex justify-center items-center flex-col mt-10 md:mt-0">
              <label htmlFor="adminPic" className='mb-3'>
                <img style={{width:'200px',height:'200px',borderRadius:'50%',}} src="https://icon-library.com/images/admin-user-icon/admin-user-icon-4.jpg" alt="" />

              </label>
              <div className="mb-3 w-full mt-20">
                <input type="text" className="p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600" placeholder='Username'/>
              </div>
              <div className="mb-3 w-full">
                <input type="text" className="p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600" placeholder='Password'/>
              </div>
              <div className="mb-3 w-full">
                <input type="text" className="p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600" placeholder='Confirm Password'/>
              </div>
              <div className="my-3 w-full flex justify-evenly">
                <button className="bg-orange-600 text-white px-4 py-2 rounded">RESET</button>
                <button className="bg-orange-900 text-white px-4 py-2 rounded">UPDATE</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
