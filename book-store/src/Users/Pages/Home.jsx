import React from 'react'
import Header from '../../Users/Components/Header'
import { FaSearch } from "react-icons/fa";
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <Header/>
      {/* landing */}
      <div style={{height:'500px'}} className='flex flex-col justify-center items-center bg-[url(https://wallpapercave.com/wp/wp2036967.jpg)] bh-cover bg-center text-white'>
        <div style={{height:'500px',backgroundColor:'rgba(0,0,0,0.5)'}} className='w-full flex flex-col justify-center items-center'>
          <h1 className='text-5xl font-bold '>Wonderful Gifts</h1>
          <p>Give your family and friends a book</p>
          <div className='mt-9 flex'>
            <input type="text" placeholder='Search Books' className='bg-white p-2 rounded-3xl placeholder-gray-500 w-100 text-black' />
            <FaSearch  className='text-gray-500' style={{margin:"10px",fontSize:"30px"}}/>
          </div>
        </div>
      </div>
      {/* new arrivals */}
      <section className='md:px-40 p-5 my-5 flex flex-col justify-center items-center'>
        <h1 className='text-2xl font-bold'>NEW ARRIVALS</h1>
        <h1 className='text-3xl'>Explore Our Latest Collection</h1>
        <div className='md:grid grid-cols-4 w-full my-10'>
          <div className='shadow rounded p-3 mx-4'>
            <img width={'100%'} height={'300px'} src="img" alt="book" />
            <div className='flex flex-col justify-center items-center mt-4'>
              <p className='text-blue-700 font-bold text-lg'>author</p>
              <p>booktitle</p>
              <p>discountPrice</p>
            </div>
          </div>
        </div>
        <div className='text-center my-10'>
          <Link to={'/all-books'} className='bg-blue-800 p-3 text-white font-bold'>Explore More...</Link>
        </div>

      </section>
      {/* authors */}
      <section className='md:grid grid-cols-2 items-center gap-10 my-5 md:px-40 p-5'>
        <div className='text-center'>
          <h1 className='text-lg font-medium'>FEATURED AUTHORS</h1>
          <h2 className='text-xl'>Captivates with every word</h2>
          <p className='text-justify my-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui quam in alias saepe temporibus aperiam perferendis commodi delectus, consectetur assumenda, ea neque eaque deserunt, repellat velit nisi voluptate labore cupiditate?</p>
          <p className='text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui quam in alias saepe temporibus aperiam perferendis commodi delectus, consectetur assumenda, ea neque eaque deserunt, repellat velit nisi voluptate labore cupiditate?</p>
        </div>
        <div className='p-5 flex justify-center items-center'>
          <img src="https://tse3.mm.bing.net/th/id/OIP.PTtw4RnfcZonsOkG1N1a-QHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" alt="author" />
        </div>
      </section>

    </div>
  )
}

export default Home
