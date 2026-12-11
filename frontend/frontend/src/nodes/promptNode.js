import { BaseNode } from "../components/BaseNode";
import { Position } from "reactflow";

export const PromptNode = ({ id }) => {
  return (
    <BaseNode
      title="Prompt"
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-input`,
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-output`,
        },
      ]}
    >
      <label>
        Prompt:
        <textarea
          rows={3}
          style={{ width: "100%", marginTop: 5 }}
          placeholder="Enter prompt..."
          style={{
              width: "100%",
              padding: "6px 8px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              marginTop: "4px",
              boxSizing: "border-box",
            }}
        />
      </label>
    </BaseNode>
  );
};