// submit.js

import { useStore } from "./store";

export const SubmitButton = () => {
  // Get the current nodes and edges from the Zustand store
  const { nodes, edges } = useStore();

  // Function that runs when the button is clicked
  const handleSubmit = async () => {
    try {
      // Send nodes and edges to the backend
      const response = await fetch(
        "http://localhost:8000/pipelines/parse",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nodes,
            edges,
          }),
        }
      );

      // Convert the response into a JavaScript object
      const result = await response.json();

      // Display the backend response
      alert(
        `Pipeline Analysis

Number of Nodes: ${result.num_nodes}
Number of Edges: ${result.num_edges}
Is DAG: ${result.is_dag ? "Yes ✅" : "No ❌"}`
      );
    } catch (error) {
      console.error("Error submitting pipeline:", error);

      alert("Failed to connect to the backend.");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: "20px",
      }}
    >
      <button
        onClick={handleSubmit}
        style={{
          padding: "10px 20px",
          background: "#1f2937",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "600",
        }}
      >Submit</button>
    </div>
  );
};