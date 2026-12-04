const CustomLegend = ({
  showIncome,
  showExpense,
  onToggleIncome,
  onToggleExpense,
}) => {
  return (
    <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
      <button
        type="button"
        onClick={onToggleIncome}
        style={{
          opacity: showIncome ? 1 : 0.45,
          cursor: "pointer",
          background: "none",
          border: "none",
          display: "inline-flex",   
          alignItems: "center",
          gap: "6px",
          borderRadius:"50%"
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            backgroundColor: "#16A34A",
            display: "inline-block",
            borderRadius:"50%"
          }}
        />
        Income
      </button>

      <button
        type="button"
        onClick={onToggleExpense}
        style={{
          opacity: showExpense ? 1 : 0.45,
          cursor: "pointer",
          background: "none",
          border: "none",
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            backgroundColor: "#EF4444",
            display: "inline-block",
            borderRadius:"50%"
          }}
        />
        Expense
      </button>
    </div>
  );
};

export default CustomLegend;