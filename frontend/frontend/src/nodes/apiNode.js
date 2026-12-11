import { BaseNode } from "../components/BaseNode";
import { Position } from "reactflow";

export const ApiNode = ({ id }) => {
  return (
    <BaseNode
      title="API"
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-request`,
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-response`,
        },
      ]}
    >
      <label>
        Endpoint:
        <input
          type="text"
          placeholder="/api/users"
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