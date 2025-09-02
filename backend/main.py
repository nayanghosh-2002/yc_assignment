from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"Ping": "Pong"}

@app.post("/pipelines/parse")
async def parse_pipeline(pipeline: dict):
    nodes = pipeline.get('nodes', [])
    edges = pipeline.get('edges', [])
    num_nodes = len(nodes)
    num_edges = len(edges)

    # If no nodes, return is_dag=False directly
    if num_nodes == 0:
        return {"num_nodes": 0, "num_edges": 0, "is_dag": False}

    # Build adjacency list
    from collections import defaultdict, deque
    graph = defaultdict(list)
    indegree = defaultdict(int)

    for edge in edges:
        src = edge['source']
        tgt = edge['target']
        graph[src].append(tgt)
        indegree[tgt] += 1

    queue = deque([n['id'] for n in nodes if indegree[n['id']] == 0])
    visited = 0

    while queue:
        node = queue.popleft()
        visited += 1
        for neighbor in graph[node]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:
                queue.append(neighbor)

    is_dag = visited == num_nodes
    return {"num_nodes": num_nodes, "num_edges": num_edges, "is_dag": is_dag}
