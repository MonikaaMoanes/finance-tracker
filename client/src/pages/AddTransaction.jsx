import "../styles/form.css";

function AddTransaction() {
  return (
    <div className="form-container">
      <h2>Add Transaction</h2>

      <input placeholder="Amount" />
      <input placeholder="Category" />
      <input placeholder="Description" />

      <button>Add</button>
    </div>
  );
}

export default AddTransaction;
