// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div style={{ padding:"20px", background:"#ffffff", borderBottom:"1px solid #e5e7eb" }}>
            <div
                style={{
                    marginTop: "20px",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px",
                }}
>
               <DraggableNode type="customInput" label="Input" />
               <DraggableNode type="llm" label="LLM" />
               <DraggableNode type="customOutput" label="Output" />
               <DraggableNode type="text" label="Text" />

               <DraggableNode type="prompt" label="Prompt" />
               <DraggableNode type="api" label="API" />
               <DraggableNode type="image" label="Image" />
               <DraggableNode type="filter" label="Filter" />
               <DraggableNode type="delay" label="Delay" />
            </div>
        </div>
    );
};
