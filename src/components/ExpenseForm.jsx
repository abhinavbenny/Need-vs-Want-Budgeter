
import { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Need");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter a valid expense name and amount.");
      return;
    }

    onAddExpense({
      id: Date.now(),
      name: name.trim(),
      amount: Number(amount),
      category,
    });

    setName("");
    setAmount("");
    setCategory("Need");
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>Add New Expense</h2>

      <label>Expense Name</label>
      <input
        type="text"
        placeholder="e.g. Groceries"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label>Amount (₹)</label>
      <input
        type="number"
        placeholder="Enter amount"
        min="0.01"
        step="0.01"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <label>Category</label>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Need">Need</option>
        <option value="Want">Want</option>
      </select>

      <button type="submit">+ Add Expense</button>
    </form>
  );
}

export default ExpenseForm;
