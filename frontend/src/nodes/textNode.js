import React, { useState, useEffect, useRef } from 'react';
import { Handle, Position, useUpdateNodeInternals, useReactFlow } from 'reactflow';
import { useStore } from '../store/store'; // Zustand store

const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState('');
  
  // Extract unique variables from {{variable}} syntax
  const variables = React.useMemo(() => {
    return [...new Set(
      (currText.match(/{{\s*[\w$]+\s*}}/g) || [])
        .map(v => v.slice(2, -2).trim())
    )];
  }, [currText]);

  const [textAreaHeight, setTextAreaHeight] = useState(40);
  const shadowRef = useRef(null);
  const updateNodeInternals = useUpdateNodeInternals();
  const { deleteElements } = useReactFlow();

  // Get edges
  const edges = useStore(state => state.edges);

  useEffect(() => {
    if (shadowRef.current) {
      shadowRef.current.innerText = currText + '\n';
      setTextAreaHeight(shadowRef.current.offsetHeight);
      updateNodeInternals(id);
    }
  }, [currText, updateNodeInternals, id]);

  const handleDelete = () => {
    deleteElements({ nodes: [{ id }] });
  };

  // Check if handle is connected
  const isHandleConnected = (handleId, type) => {
    if (!edges) return false;
    if (type === 'target') {
      return edges.some(e => e.target === id && e.targetHandle === handleId);
    } else if (type === 'source') {
      return edges.some(e => e.source === id && e.sourceHandle === handleId);
    }
    return false;
  };

  return (
    <div className="node-container text-node">
      {/* Header */}
      <div className="node-header">
        <div className="node-title">Text</div>
        <button className="delete-btn" onClick={handleDelete}>✕</button>
      </div>

      {/* div to measure textarea height */}
      <div ref={shadowRef} className="shadow-measure" />

      {/* Input handles */}
      {variables.map((v, i) => {
        const handleId = `${id}-${v}`;
        const connected = isHandleConnected(handleId, 'target');
        return (
          <Handle
            key={handleId}
            type="target"
            position={Position.Left}
            id={handleId}
            className="handle-input"
            style={{
              background: connected ? 'green' : '',
              top: 40 + i * 24,   
            }}
          />
        );
      })}

      {/* Textarea input */}
      <textarea
        className="node-textarea"
        value={currText}
        onChange={e => setCurrText(e.target.value)}
        style={{ height: `${textAreaHeight}px` }}
        placeholder="{{ input }}"
      />

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        className="handle-output"
        style={{
          background: isHandleConnected(`${id}-output`, 'source') ? 'green' : undefined,
          
        }}
      />
    </div>
  );
};

export { TextNode };
