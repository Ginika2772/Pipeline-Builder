// textNode.js

import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "../components/BaseNode";

// Extract variables like {{name}}, {{age}}, {{user_name}}
const extractVariables = (text) => {
  const regex = /\{\{([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g;

  const matches = [...text.matchAll(regex)];

  const variables = matches.map((match) => match[1]);

  return [...new Set(variables)];
};

export const TextNode = ({ id, data }) => {
  // State for text
  const [currText, setCurrText] = useState(
    data?.text || "{{input}}"
  );

  // Update text when user types
  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // Get variables from the current text
  const variables = extractVariables(currText);

  // Create one input handle for each variable
  const variableHandles = variables.map((variable, index) => ({
    type: "target",
    position: Position.Left,
    id: `${id}-${variable}`,
    style: {
      top: `${((index + 1) * 100) / (variables.length + 1)}%`,
    },
  }));

  // Combine variable handles and output handle
  const handles = [
    ...variableHandles,
    {
      type: "source",
      position: Position.Right,
      id: `${id}-output`,
    },
  ];

  // Calculate dynamic height
  const lineCount = currText.split("\n").length;

  const nodeHeight = Math.max(120, 80 + lineCount * 24);

  // Calculate dynamic width
  const nodeWidth = Math.min(
    420,
    Math.max(240, currText.length * 7)
  );

  return (
    <BaseNode
      title="Text"
      handles={handles}
      style={{
        width: nodeWidth,
        minHeight: nodeHeight,
      }}
    >
      <label>
        Text:
      </label>

      <textarea
        value={currText}
        onChange={handleTextChange}
        rows={Math.max(2, lineCount)}
        style={{
          width: "100%",
          resize: "none",
          overflow: "hidden",
          marginTop: "8px",
          padding: "6px 8px",
          border: "1px solid #d1d5db",
          borderRadius: "6px",
          boxSizing: "border-box",
        }}
      />
    </BaseNode>
  );
};