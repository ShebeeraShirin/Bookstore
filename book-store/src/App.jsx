
import './App.css'
import {Route,Routes} from 'react-router-dom'
import Home from './Users/Pages/Home'
import Auth from './Pages/Auth'
import Career from './Users/Pages/Career'
import Contact from './Users/Pages/Contact'
import ViewBook from './Users/Pages/ViewBook'
import Allbook from './Users/Pages/Allbook'
import Preloader from './Components/Preloader'
import { useEffect, useState } from 'react'
import Dashboard from './Admin/pages/Dashboard'
import Profile from './Users/Pages/Profile'
import Resource from './Admin/pages/Resource'
import Settings from './Admin/pages/Settings'


function App() {
  const[loading,setLoading]=useState(true)

  useEffect(()=>{
    setTimeout(()=>{
      setLoading(false)
    },5000)
  },[])
  

  return (
    <>
      <Routes>
        <Route path='' element={loading?<Preloader/>:<Home/>}/>
        <Route path='/login' element={<Auth/>}/>
        <Route path='/register' element={<Auth register/>}/>
        <Route path='/all-books' element={<Allbook/>}/>
        <Route path='/career' element={<Career/>}/>
        <Route path='/contact' element={<Contact/>}/>

        {/* user */}
        <Route path='/all-books/:id/view' element={<ViewBook/>}/>
        <Route path='/profile' element={<Profile/>}/>

        {/* admin */}
        <Route path='/admin' element={<Dashboard/>}/>
        <Route path='/admin-resources' element={<Resource/>}/>
        <Route path='/admin-settings' element={<Settings/>}/>

        
      </Routes>
    </>
  )
}

export default App
