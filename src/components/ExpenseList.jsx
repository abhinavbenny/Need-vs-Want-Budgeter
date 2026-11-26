
function ExpenseList({ title, expenses, type, onDelete }) {
  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return (
    <div className={`expense-list ${type}`}>
      <div className="list-header">
        <h2>{title}</h2>
        <span>
            {expenses.length}{" "}
            {expenses.length === 1 ? "expense" : "expenses"}
        </span>
      </div>

      {expenses.length === 0 ? (
        <p className="empty-message">No expenses added yet.</p>
      ) : (
        expenses.map((expense) => (
          <div className="expense-item" key={expense.id}>
            <div>
              <h3>{expense.name}</h3>
              <p>₹{expense.amount.toLocaleString("en-IN")}</p>
            </div>

            <button
              className="delete-btn"
              onClick={() => onDelete(expense.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}

      <div className="list-total">
        Total: ₹{total.toLocaleString("en-IN")}
      </div>
    </div>
  );
}

export default ExpenseList;
