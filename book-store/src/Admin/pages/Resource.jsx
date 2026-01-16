import React, { useState } from 'react'
import Adminheader from '../Components/Adminheader'
import Adminsidebar from '../Components/Adminsidebar'


function Resource() {
  const [bookListStatus, setBookListStatus] = useState(true)
  const [usersListStatus, setUsersListStatus] = useState(false)
  return (
    <div>
      <Adminheader />
      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <Adminsidebar />
        </div>
        <div className="col-span-4 p-10">
          <h1 className="text-3xl text-center font-bold">all collections</h1>
          {/* tabs */}
          <div className="flex justify-center items-center my-8 font-medium text-lg">
            <p onClick={() => { setBookListStatus(true); setUsersListStatus(false) }} className={bookListStatus ? 'text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Books</p>

            <p onClick={() => { setUsersListStatus(true); setBookListStatus(false) }} className={usersListStatus ? 'text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Users</p>
          </div>
          {/* CONTENTS */}
          {bookListStatus&&<div className="md:grid grid-cols-4 w-full my-5">
            {/* duplicate card */}
            <div className="shadow rounded p-3 m-4">
              <img width={'100%'} height={'300px'} src="" alt="book" />
              <div className="flex flex-col justify-center items-center mt-4">
                <p className="text-blue-700 font-bold text-lg">author</p>
                <p>title</p>
                <p>$ 444</p>
                <button className="p-3 rounded border bg-green-700 w-full text-white hover:border-green-600 hover:bg-white hover:text-green-700">approve</button>
                <div className="flex justify-end w-full">
                  <img width={'40px'} height={'20px'} src="https://static.vecteezy.com/system/resources/previews/024/382/913/non_2x/green-check-mark-icon-symbol-logo-in-a-circle-tick-symbol-green-checkmark-approve-transparent-free-png.png" alt="tick mark" />
                </div>
              </div>
            </div>
          </div>}

          {
            usersListStatus&&
            <div className="md:grid grid-cols-3 w-full my-5">
              {/* duplicate card */}
              <div className="shadow rounded p-2 m-2 bg-gray-200">
                <p className="text-red-700 font-bold text-md">ID:</p>
                <div className="flex items-center mt-3">
                  <img width={'100px'} height={'100px'} style={{borderRadius:'50%'}} src="https://th.bing.com/th/id/R.c3631c652abe1185b1874da24af0b7c7?rik=XBP%2fc%2fsPy7r3HQ&riu=http%3a%2f%2fpluspng.com%2fimg-png%2fpng-user-icon-circled-user-icon-2240.png&ehk=z4ciEVsNoCZtWiFvQQ0k4C3KTQ6wt%2biSysxPKZHGrCc%3d&risl=&pid=ImgRaw&r=0" alt="user" />
                  <div className="flex flex-col ml-3 w-full">
                    <p className="text-blue-800 text-lg font-bold">username</p>
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
      </div>

    </div>
  )
}

export default Resource
