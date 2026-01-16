import React from 'react'

function Adminheader() {
  return (
    <div>
      <div className="flex justify-between items-center p-3 md:px-20">
        {/* logo */}
      <div className='flex items-center'>
        <img width={"50px"} height={"50px"} src='https://th.bing.com/th/id/R.c82efd6b522bfab217d60c74797f9e47?rik=H08qmiukwrZfyA&riu=http%3a%2f%2fpngimg.com%2fuploads%2fbook%2fbook_PNG2115.png&ehk=IKy%2fAByBqMBKag%2bsy8y5WQv9VpYGVEitPfJPhecOevk%3d&risl=1&pid=ImgRaw&r=0' alt='logo'/>
        <h1 className='text-2xl font-bold ms-2 '>BOOKSTORE</h1>
      </div>

      {/* logout back */}
      <button className='border border-black rounded px-3 py-2 ms-3 hover:bg-black hover:text-white'>{" "}
        Logout{" "}
      </button>
      </div>
      <div className="w-full p-3 bg-black text-white">
        <marquee>Welcome. admin! You're all set to mange and monitor the system. Let's get to work!</marquee>
      </div>
      
    </div>
  )
}

export default Adminheader
