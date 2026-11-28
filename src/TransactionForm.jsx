import { useState, useEffect } from 'react' //We need useEffect to update the form whenever a transaction is selected.

function TransactionForm({ onAddTransaction, onUpdateTransaction, editingTransaction,onCancelEdit }) {

  const [title, setTitle] = useState('') 
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('')
  const [date, setDate] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {                                       //useEffect runs when editingTransaction changes.
  if (editingTransaction) {                           //if (editingTransaction) checks whether a transaction was selected.
    setTitle(editingTransaction.title)                //setTitle, setAmount, setType, and setDate fill the form with its existing details.
    setAmount(String(editingTransaction.amount))      //String() converts the amount into text because our amount input uses string state
    setCategory(editingTransaction.category || '')      
    setType(editingTransaction.type)
    setDate(editingTransaction.date)                    
    }
  else {                                             //editingTransaction becomes null, React runs the else block and clears all four fields.
    setTitle('')
    setAmount('')
    setCategory('')
    setType('')
    setDate('')
    }
  }, [editingTransaction])

function handleSubmit(e) {
  e.preventDefault() 

  if (!title.trim() || !amount || Number(amount) <= 0 || !type || !date) {
  alert('Please enter valid transaction details')
  return
  } //this for pop up alert if user enter invalid data

  const newTransaction = {
  id: Date.now(),
  title: title,
  amount: Number(amount),
  category: category,
  type: type,
  date: date
  } // this is for creating a new transaction object with the entered details


if (editingTransaction) {          //if (editingTransaction) checks whether we are editing an existing transaction.
  onUpdateTransaction({
    ...newTransaction,             //...newTransaction copies the updated details.
    id: editingTransaction.id      //id: editingTransaction.id keeps the original transaction ID.
  })
} else {                            //else adds a new transaction when we are not editing.
  onAddTransaction(newTransaction)
}


setTitle('')
setAmount('')
setCategory('')
setType('')
setDate('')


  console.log('Submit button clicked!')
  console.log('Title:', title)
  console.log('Amount:', amount)
  console.log('Type:', type)
  console.log('Date:', date)
}

    return (
    <div className="form-container">
      <h2>Add Transaction</h2>

      <form onSubmit={handleSubmit}>


        <label>Transaction Title</label><br/>
        <input
          className="form-input"
          type="text"
          placeholder="Enter transaction title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
       /><br/><br/>

        <label>Amount</label><br/>
        <input
          className="form-input"
          type="number"
          placeholder="Enter amount"
           value={amount}
           onChange={(e) => setAmount(e.target.value)}
        /><br/><br/>

        <label>Date</label>

        <input
          className="form-input"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        /> <br/><br/>

        <label>Category</label><br />
        <select
          className="form-input"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
         <option value="">Select Category</option>
         <option value="Food">Food</option>
         <option value="Travel">Travel</option>
         <option value="Shopping">Shopping</option>
         <option value="Bills">Bills</option>
         <option value="Salary">Salary</option>
         <option value="Other">Other</option>
        </select>
        <br /><br />

        <label>Transaction Type</label><br/>
        <select
         className="form-input"
         value={type}
         onChange={(e) => setType(e.target.value)}
       >
          <option value="">Select Type</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select><br/><br/>

       <div className="form-buttons">
         <button className="add-button" type="submit">
           {editingTransaction ? 'Update Transaction' : 'Add Transaction'}
         </button>

        {editingTransaction && (       //editingTransaction && means the Cancel button appears only when editing.
         <button
           type="button"               //type="button" prevents it from submitting the form
           className="cancel-button"
           onClick={onCancelEdit}      //onClick={onCancelEdit} calls our cancel function.
         >
              Cancel
         </button>
  )}
</div>                                                         

      </form>
    </div>
  )
}

export default TransactionForm