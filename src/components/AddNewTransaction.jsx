import React, { useState } from 'react'

const AddNewTransaction = ({ addTransaction }) => {

  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [type, setType] = useState("")
  const [category, setCategory] = useState("")
  const [date, setDate] = useState("")

  const handleAdd = () => {
    const newTransaction = {
      title,
      amount,
      type,
      category,
      date,
      id: Date.now()
    }
    if (!title || !amount || !type || !category || !date) {
    alert("Please fill all fields");
    return;
  } addTransaction(newTransaction)

    setTitle("")
    setAmount("")
    setType("")
    setCategory("")
    setDate("")
  }

  
  return (
    <div className='p-7 upper'>
      <div className='flex flex-col p-7 bg-blue-100 rounded-2xl shadow-[0_1px_20px_rgba(0,0,0,0.1),0_-1px_20px_rgba(0,0,0,0.1)]'>

        <h1 className='text-xl font-bold text-black'>Add New Transaction</h1>
        <hr className='text-gray-300 mt-2'/>

        <div className='flex flex-wrap justify-between'>

          {/* Title */}
          <div className='p-5 w-1/4'>
            <h4 className='font-medium text-black'>Title</h4>
            <input
              required className='font-medium text-black shadow-[0_1px_20px_rgba(0,0,0,0.1),0_-1px_20px_rgba(0,0,0,0.1)] pr-25 pl-3 py-3 rounded mt-2'
              type="text"
              placeholder='Enter title'
              value={title}
              onChange={(e)=>setTitle(e.target.value)}
            />
          </div>

          {/* Amount */}
          <div className='p-5 w-1/4'>
            <h4 className='font-medium text-black'>Amount</h4>
            <input
              required className='font-medium text-black shadow-[0_1px_20px_rgba(0,0,0,0.1),0_-1px_20px_rgba(0,0,0,0.1)] pr-25 pl-3 py-3 rounded mt-2'
              type="number"
              placeholder='Enter Amount'
              value={amount}
              onChange={(e)=>setAmount(e.target.value)}
            />
          </div>

          {/* Type */}
          <div className='p-5 w-1/4'>
            <h4 className='font-medium text-black'>Type</h4>
            <input
              required className='font-medium text-black shadow-[0_1px_20px_rgba(0,0,0,0.1),0_-1px_20px_rgba(0,0,0,0.1)] pr-25 pl-3 py-3 rounded mt-2'
              type="text"
              placeholder='earned/spent'
              value={type}
              onChange={(e)=>setType(e.target.value)}
            />
          </div>

          {/* Category */}
          <div className='p-5 w-1/4'>
            <h4 className='font-medium text-black'>Category</h4>
            <input
             required className='font-medium text-black shadow-[0_1px_20px_rgba(0,0,0,0.1),0_-1px_20px_rgba(0,0,0,0.1)] pr-25 pl-3 py-3 rounded mt-2'
              type="text"
              placeholder='Enter Category'
              value={category}
              onChange={(e)=>setCategory(e.target.value)}
            />
          </div>

          {/* Date */}
          <div className='p-5 w-1/4'>
            <h4 className='font-medium text-black'>Date</h4>
            <input
             required className='font-medium text-black shadow-[0_1px_20px_rgba(0,0,0,0.1),0_-1px_20px_rgba(0,0,0,0.1)] pr-30 pl-3 py-3 rounded mt-2'
              type="date"
              value={date}
              onChange={(e)=>setDate(e.target.value)}
            />
          </div>

        </div>

        <hr className='text-gray-300'/>

        <div className='gap-4 flex justify-center mt-2'>
          <button onClick={()=>{
            if (type.toLowerCase() === "spent" ){
              handleAdd();
            }else{
              alert("please press Add Income button")
            }
          }}
           
            
            className='px-20 py-3 bg-linear-to-t from-red-950 to-red-500 text-white font-medium rounded'
          >
            Add Expenses
          </button>

          <button
             onClick={()=>{
            if(type.toLowerCase() === "earned" ) {
              handleAdd();
            }else{
              alert("please press Add Expenses button")
            }
          }}
            className='px-20 py-3 bg-linear-to-t from-green-950 to-green-500 text-white font-medium rounded'
          >
            Add Income
          </button>
        </div>

      </div>
    </div>
  )
}

export default AddNewTransaction
