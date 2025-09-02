import React from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store/store'; //  Zustand store

const BaseNode = ({ id, label, fields = [], handles = [] }) => {
  const removeNode = useStore((state) => state.removeNode);
  const edges = useStore((state) => state.edges); // edges from global store

  const isHandleConnected = (handle) => {
    if (handle.type === 'source') {
      return edges.some(
        (e) => e.source === id && e.sourceHandle === handle.id
      );
    } else if (handle.type === 'target') {
      return edges.some(
        (e) => e.target === id && e.targetHandle === handle.id
      );
    }
    return false;
  };

  return (
    <div className="node-container">
      <div className="node-header">
        <div className="node-title">{label}</div>
        <button className="delete-btn" title="Delete node" onClick={() => removeNode(id)}>
          ✕
        </button>
      </div>

      <div>
        {fields.map(({ name, label, value, onChange, type = 'text', options = [] }) => (
          <div className="node-field" key={name}>
            <label>{label}</label>
            {type === 'select' ? (
              <select value={value} onChange={onChange}>
                {options.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : type === 'textarea' ? (
              <textarea value={value} onChange={onChange} className="node-textarea" />
            ) : (
              <input type={type} value={value} onChange={onChange} />
            )}
          </div>
        ))}
      </div>

      {handles.map((handle) => {
        const connected = isHandleConnected(handle);
        const baseStyle = handle.style || {};
        const style = {
          ...baseStyle,
          background: connected ? 'green' : baseStyle.background || 'inherit',
          borderColor: connected ? 'green' : baseStyle.borderColor || '#9c7cff',
        };

        return (
          <Handle
            key={handle.id}
            type={handle.type}
            position={handle.position || Position.Left}
            id={handle.id}
            style={style}
          />
        );
      })}
    </div>
  );
};

export { BaseNode };
