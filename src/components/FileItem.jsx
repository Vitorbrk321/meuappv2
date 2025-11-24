export default function FileItem({ name, size }) {
  return (
    <div
      style={{
        background: "#000000ff",
        padding: "12px 16px",
        borderRadius: "10px",
        border: "1px solid #e0e0e0",
        boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: "15px" }}>{name}</div>

      <div
        style={{
          fontSize: "12px",
          color: "#555",
          background: "#eef1f7",
          padding: "4px 8px",
          borderRadius: "6px",
        }}
      >
        {size}
      </div>
    </div>
  );
}
