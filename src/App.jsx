import Card from './Card'
import './App.css'
import TransactionForm from './TransactionForm'
import { useState, useEffect } from 'react'

function App() {

  const [transactions, setTransactions] = useState(() => {
  const savedTransactions = localStorage.getItem('transactions')

  return savedTransactions ? JSON.parse(savedTransactions) : []
  })
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('All')     //'selectedCategory' stores the category selected by the user.'setSelectedCategory' updates the selected category.'All' means all transactions should be displayed initially.

  useEffect(() => {
  localStorage.setItem('transactions', JSON.stringify(transactions))
  }, [transactions])

    function addTransaction(newTransaction) {
       setTransactions([...transactions, newTransaction]) 
    }

    function updateTransaction(updatedTransaction) {       //updateTransaction receives the edited transaction.
       setTransactions((currentTransactions) =>
       currentTransactions.map((transaction) =>            //.map() checks every transaction in the list.
       transaction.id === updatedTransaction.id            //If the IDs match, it replaces the old transaction with the updated one.Otherwise, it keeps the existing transaction.
        ? updatedTransaction
        : transaction
        )
     )

       setEditingTransaction(null)                         //setEditingTransaction(null) clears the editing state after saving
    }

    function cancelEdit() {                                //cancelEdit() runs when the user clicks Cancel.
       setEditingTransaction(null)                         //setEditingTransaction(null) clears the selected transaction.
    }


    function deleteTransaction(id) {
       setTransactions((currentTransactions) =>
       currentTransactions.filter((transaction) => transaction.id !== id)
       )
   }

    const totalIncome = transactions
     .filter((transaction) => transaction.type === 'income')
     .reduce((total, transaction) => total + transaction.amount, 0)

    const totalExpenses = transactions
     .filter((transaction) => transaction.type === 'expense')
     .reduce((total, transaction) => total + transaction.amount, 0)

    const totalBalance = totalIncome - totalExpenses

    const filteredTransactions =
       selectedCategory === 'All'     //selectedCategory === 'All' checks whether the user selected All Categories.
       ? transactions                 //? transactions returns the complete transaction list.
       : transactions.filter(         //: runs the filtering condition,.filter() keeps only transactions matching the selected category.
          (transaction) =>
            (transaction.category || 'Other') === selectedCategory //transaction.category || 'Other' also handles older transactions without a category.
         )

     
  return (
    <div>
      <h1>Expense Tracker</h1>

      <h2>Dashboard</h2>
      <p>Track your money, control your spending.</p>

      <div className="cards-container">
          <Card title="Total Balance" amount={`₹${totalBalance}`} />
          <Card title="Income" amount={`₹${totalIncome}`} />
          <Card title="Expenses" amount={`₹${totalExpenses}`} />
      </div>

      <h2>Transaction History</h2>
      <select
        className="category-filter"
        value={selectedCategory}                 //value={selectedCategory} connects the dropdown to React state.
        onChange={(e) => setSelectedCategory(e.target.value)}  //onChange detects when the user selects a category.'setSelectedCategory()' saves the selected category.
      >
       <option value="All">All Categories</option>
       <option value="Food">Food</option>
       <option value="Travel">Travel</option>
       <option value="Shopping">Shopping</option>
       <option value="Bills">Bills</option>
       <option value="Salary">Salary</option>
       <option value="Other">Other</option>
      </select>

    <div className="transactions-container">
    {[...filteredTransactions]
     .sort((a, b) => new Date(b.date) - new Date(a.date))
     .map((transaction) => (
      <div className="transaction-card" key={transaction.id}>

        <div>
          <h3>{transaction.title}</h3>
          <p className={`transaction-type ${transaction.type}`}>
          {transaction.type}
          </p>
          <p>Date: {transaction.date}</p>
          <p>Category: {transaction.category || 'Other'}</p>
        </div>

        <div>
          <h3>₹{transaction.amount}</h3>
        
        <div className="transaction-actions">


        <button
           onClick={() => setEditingTransaction(transaction)}
        >
               Edit
        </button>

        <button
           className="delete-button"
           onClick={() => deleteTransaction(transaction.id)}
        >
              Delete
        </button>

</div>
        
       </div>
    </div>
  ))}
</div>
      
      <TransactionForm
       onAddTransaction={addTransaction}   //onAddTransaction adds a new transaction.
       onUpdateTransaction={updateTransaction} //onUpdateTransaction updates an existing transaction.
       editingTransaction={editingTransaction}   //editingTransaction tells the form which transaction is being edited.
       onCancelEdit={cancelEdit} //onCancelEdit allows the user to cancel editing.
      />

    </div>
  )
}

export default App