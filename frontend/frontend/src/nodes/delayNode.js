import { BaseNode } from "../components/BaseNode";
import { Position } from "reactflow";

export const DelayNode = ({ id }) => {
  return (
    <BaseNode
      title="Delay"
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
        Delay (sec):
        <input
          type="number"
          defaultValue={1}
          min={1}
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