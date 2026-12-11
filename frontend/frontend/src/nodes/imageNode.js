import { BaseNode } from "../components/BaseNode";
import { Position } from "reactflow";

export const ImageNode = ({ id }) => {
  return (
    <BaseNode
      title="Image"
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-image`,
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-output`,
        },
      ]}
    >
      <label>
        Image URL:
        <input
          type="text"
          placeholder="https://..."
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