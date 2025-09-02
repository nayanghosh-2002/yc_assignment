import { useStore } from '../store/store';

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    try {
      const res = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges })
      });

      const data = await res.json();
      alert(`Nodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag ? 'Yes' : 'No'}`);
    } catch (error) {
      alert('Failed to submit pipeline.');
      console.error(error);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', margin: '1rem' }}>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};
