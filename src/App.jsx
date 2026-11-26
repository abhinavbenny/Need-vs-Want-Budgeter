
import { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("budgetExpenses");
    return saved ? JSON.parse(saved) : [];
  });

  const addExpense = (expense) => {
    const updated = [...expenses, expense];
    setExpenses(updated);
    localStorage.setItem("budgetExpenses", JSON.stringify(updated));
  };

  const deleteExpense = (id) => {
    const updated = expenses.filter((expense) => expense.id !== id);
    setExpenses(updated);
    localStorage.setItem("budgetExpenses", JSON.stringify(updated));
  };

  const needs = expenses.filter((e) => e.category === "Need");
  const wants = expenses.filter((e) => e.category === "Want");

  return (
    <div className="app-container">
      <header>
        <h1>Need vs. Want Budgeter</h1>
        <p>Track your spending. Make smarter financial decisions.</p>
      </header>

      <Summary needs={needs} wants={wants} />

      <ExpenseForm onAddExpense={addExpense} />

      <div className="expense-columns">
        <ExpenseList
          title="Your Needs"
          expenses={needs}
          type="need"
          onDelete={deleteExpense}
        />

        <ExpenseList
          title="Your Wants"
          expenses={wants}
          type="want"
          onDelete={deleteExpense}
        />
      </div>
    </div>
  );
}

export default App;
