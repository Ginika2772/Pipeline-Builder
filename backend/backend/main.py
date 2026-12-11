from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# Allow requests from the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:3000",
    "http://127.0.0.1:3000",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Request body model
class Pipeline(BaseModel):
    nodes: list
    edges: list


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    # Count nodes and edges
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)

    # Build adjacency list
    graph = {}

    for node in pipeline.nodes:
        graph[node["id"]] = []

    for edge in pipeline.edges:
        source = edge["source"]
        target = edge["target"]

        # Add the connection
        graph[source].append(target)

    visited = set()
    visiting = set()

    # DFS function to detect cycles
    def dfs(node):

        # Cycle detected
        if node in visiting:
            return False

        # Already processed
        if node in visited:
            return True

        visiting.add(node)

        for neighbor in graph[node]:
            if not dfs(neighbor):
                return False

        visiting.remove(node)
        visited.add(node)

        return True

    is_dag = True

    # Check every connected component
    for node in graph:
        if node not in visited:
            if not dfs(node):
                is_dag = False
                break

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag,
    }