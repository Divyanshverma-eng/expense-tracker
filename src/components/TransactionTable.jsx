import React from 'react'

const TransactionTable = ({transaction,deleteTransaction}) => {
  return (
    <div className='p-7 upper'>
      <div className='flex flex-col p-7 bg-blue-100 rounded-2xl shadow-[0_1px_20px_rgba(0,0,0,0.1),0_-1px_20px_rgba(0,0,0,0.1)'>
      
    
      <h1 className='text-xl font-bold text-black'>Recent Transaction </h1>
      <hr className='text-gray-300 mt-2 '/>
   
  

  <table className="w-full border-collapse">
    <thead>
      <tr className="text-left text-gray-500 text-md border-b">
        <th className="py-2 px-2 font-bold">Title</th>
        <th className="py-2 px-2 font-bold">Amount</th>
        <th className="py-2 px-2 font-bold">Type</th>
        <th className="py-2 px-2 font-bold">Category</th>
        <th className="py-2 px-2 font-bold">Date</th>
      </tr>
    </thead>

    
          <tbody className='text-md'>
            {transaction.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="py-2 px-2 font-medium">{item.title}</td>

                <td className={`py-2 px-2 font-bold ${
                      item.type.toLowerCase() === "earned"
                       ? "text-green-600"
                        : "text-red-600"
                      }`}>{item.amount}</td>

                <td className={`py-2 px-2 font-bold ${
                      item.type.toLowerCase() === "earned"
                       ? "text-green-600"
                        : "text-red-600"
                      }`}>{item.type}</td>
                
                <td className="py-2 px-2 font-medium">{item.category}</td>
                <td className="py-2 px-2 font-medium">{item.date}</td>
                <td><button className="rounded w-25 h-8 bg-linear-to-l from-red-900 to-red-500  text-white font-medium  shadow-[0_1px_20px_rgba(0,0,0,0.1),0_-1px_20px_rgba(0,0,0,0.1)] 
                "
                onClick ={()=>deleteTransaction(item.id)}
                >Delete</button></td>
              </tr>
            ))}
          </tbody>
  </table>



      </div>
    </div>
  )
}

export default TransactionTable
