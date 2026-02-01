import React from 'react'

const BalanceBox = (props) => {
  return (
   <div className='p-5 flex gap-10 justify-between upper'>
     <div className="w-1/3 h-50 rounded-2xl bg-linear-to-r from-blue-950 to-blue-500 p-10">
     <h1 className="font-medium text-white tracking-wider">Total Balance</h1>
     <h1 className= "font-extrabold text-4xl text-white">₹{props.TotalBalance} </h1>
     <hr className='text-white mt-8' />
     <h4 className="font-medium text-white mt-2" >Salary </h4>
     </div>   
     
     <div className="w-1/3  h-50 rounded-2xl bg-linear-to-l from-green-950 to-green-500 p-10">
     <h1 className="font-medium text-white tracking-wider">Total Expenses</h1>
     <h1 className= "font-extrabold text-4xl text-white">₹{props.totalExpense} </h1>
     <hr className='text-white mt-8' />
     <h4 className="font-medium text-white mt-2" >Money you spent</h4>
     
     </div>  
    
     <div className="w-1/3 h-50 rounded-2xl bg-linear-to-l from-orange-900 to-orange-500 p-10">
     <h1 className="font-medium text-white tracking-wider">Remain money</h1>
     <h1 className= "font-extrabold text-4xl text-white">₹{props.saved} </h1>
     <hr className='text-white mt-8' />
     <h4 className="font-medium text-white mt-2" >Available money in your wallet</h4>
     </div>   

      
   </div> 
     
   
  )
}

export default BalanceBox
