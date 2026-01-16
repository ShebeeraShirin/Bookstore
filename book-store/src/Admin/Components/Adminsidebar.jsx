import React from 'react'
import { Link } from 'react-router-dom'
import { FaHome } from "react-icons/fa";
import { BsCollection } from "react-icons/bs";
import { IoMdSettings } from "react-icons/io";

function Adminsidebar() {
  return (
    <div>
      <div>
        <div className="bg-blue-100 md:min-h-screen h-fit md:flex text-center flex-col py-10">
          <div className="flex justify-center">
            <img style={{width:'100px',height:'100px',borderRadius:'50%'}} src="https://icon-library.com/images/admin-user-icon/admin-user-icon-4.jpg" alt="admin profile" />
          </div>
          <h1 className="text-xl fontbold my-5">adminName</h1>
          <div className="md:text-left mx-auto mt-10">
            <div className="mt-3">
              <Link to={'/admin-dashboard'}><FaHome />Home</Link>
            </div>
            <div className="mt-3">
              <Link to={'/admin-resources'}><BsCollection />Collections</Link>
            </div>
            <div className="mt-3">
              <Link to={'/admin-settings'}><IoMdSettings />Settings</Link>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  )
}

export default Adminsidebar
