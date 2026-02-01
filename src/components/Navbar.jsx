import React from 'react'
import Dashboard from '../pages/Dashboard'

import { Link } from "react-router-dom";

const Navbar = () => {
  return (
 <nav className="sticky top-0 z-50 min-h-19 bg-linear-to-r from-blue-950 to-fuchsia-500 pt-2 ">
  <div className='bg-transparent  p-3 shadow-[0_4px_6px_rgba(0,0,0,0.3),0_-4px_6px_rgba(0,0,0,0.3)] overflow-hidden flex justify-between items-center'>
    <h1 className=' font-bold text-2xl text-white tracking-wide'>Expense Tracker</h1>
    <Dashboard/>
    {/* <Transaction/> */}
        <Link to="/Transaction" className="text-white">Transaction</Link>
        <Link to="/Analytics" className="text-white">Analytics</Link>
        <Link to="/Setting" className="text-white">Setting</Link>
        <Link to="/Profile" className="text-white mr-10">Profile</Link>

  </div>
 </nav>
  )
}

export default Navbar
