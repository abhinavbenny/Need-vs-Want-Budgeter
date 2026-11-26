
function Summary({ needs, wants }) {
  const totalNeeds = needs.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const totalWants = wants.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const total = totalNeeds + totalWants;

  return (
    <div className="summary">
      <div className="summary-card overall">
        <p>Total Expenses</p>
        <h2>₹{total.toLocaleString("en-IN")}</h2>
      </div>

      <div className="summary-card needs-card">
        <p>Total Needs</p>
        <h2>₹{totalNeeds.toLocaleString("en-IN")}</h2>
      </div>

      <div className="summary-card wants-card">
        <p>Total Wants</p>
        <h2>₹{totalWants.toLocaleString("en-IN")}</h2>
      </div>
    </div>
  );
}

export default Summary;
