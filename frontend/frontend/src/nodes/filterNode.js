import { BaseNode } from "../components/BaseNode";
import { Position } from "reactflow";

export const FilterNode = ({ id }) => {
  return (
    <BaseNode
      title="Filter"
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
        Condition:
        <select style={{
              width: "100%",
              padding: "6px 8px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              marginTop: "4px",
              boxSizing: "border-box",
            }}>
          <option>Contains</option>
          <option>Equals</option>
          <option>Starts With</option>
        </select>
      </label>
    </BaseNode>
  );
};