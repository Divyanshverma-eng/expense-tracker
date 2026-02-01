import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import BalanceBox from './components/BalanceBox'
import AddNewTransaction from './components/AddNewTransaction'
import TransactionTable from './components/TransactionTable'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Analytics from './pages/Analytics'
import Setting from './pages/Setting'
import Transaction from './pages/Transaction'
import {Routes,Route} from "react-router-dom"


const App = () => {

  const [transaction, setTransaction] = useState([])

  // refresh pe localStorage se data load
  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("transactions")) || []
    setTransaction(saved)
  }, [])

  //  add + localStorage sync
  const addTransaction = (newTransaction) => {
    setTransaction(prev => {
      const updated = [...prev, newTransaction]
      localStorage.setItem(
        "transactions",
        JSON.stringify(updated)
      )
      return updated
    })
  }

  //delete transaction 

   const deleteTransaction=(id)=>{
    setTransaction(prev=>{
      const update = prev.filter(item =>item.id !==id)
      
      localStorage.setItem("transactions",JSON.stringify(update))
      return update

    })

    }

    //total of income and expense 
  const totalIncome=transaction
   .filter(item=>item.type.toLowerCase()==="earned")
   .reduce((sum,item)=>sum +Number(item.amount),0)

  const totalExpense= transaction
  .filter(item=>item.type.toLowerCase()==="spent")
  .reduce((sum,item)=> sum+ Number(item.amount),0)
    
  
  const TotalBalance = totalIncome + totalExpense
  const saved =TotalBalance - totalExpense

  return (
    <>
      <Navbar/>
      <BalanceBox TotalBalance={TotalBalance} saved={saved} totalExpense={totalExpense} />
      <AddNewTransaction addTransaction={addTransaction}/>
      <TransactionTable transaction={transaction} deleteTransaction={deleteTransaction}/>

      {/* router */}

      <Routes>
        <Route path="/Dashboard" element={<Dashboard/>}/>
        <Route path="/Profile" element={<Profile/>}/>
        <Route path="/Analytics" element={<Analytics/>}/>
        <Route path="/Setting" element={<Setting/>}/>
        <Route path="/Transaction" element={<Transaction/>}/>
      </Routes>
    </>
  )
}


export default App
