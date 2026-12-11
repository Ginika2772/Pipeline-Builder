import { Handle } from "reactflow";

export const BaseNode = ({
  title,
  handles = [],
  children,
  style = {},
}) => {
  return (
    <div
      style={{
        width: 240,
        minHeight: 120,
        background: "#ffffff",
        border: "1px solid #dbe3ef",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        padding: "14px",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        transition: "0.2s",

        ...style,
      }}
    >
      {/* Header */}
      <div
        style={{
          fontSize: "18px",
          fontWeight: "700",
          color: "#1e3a8a",
          borderBottom: "1px solid #e5e7eb",
          paddingBottom: "8px",
        }}
      >
        {title}
      </div>

      {/* Node Specific Content */}
      <div>
        {children}
      </div>

      {/* Render Handles */}
      {handles.map((handle) => (
        <Handle 
          key={handle.id}
          {...handle}
          style={{background:"#2563eb", width:10, height:10, ...(handle.style || {}) }}
        />
      ))}
    </div>
  );
};