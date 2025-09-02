// nodes/mathNode.js
import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const MathNode = ({ id }) => {
  const [operator, setOperator] = useState('+');

  return (
    <BaseNode
      id={id}
      label="Math Operation"
      fields={[
        { name: 'operator', label: '', value: operator, onChange: (e) => setOperator(e.target.value), type: 'select', options: ['+', '-', '*', '/'] }
      ]}
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-a`, style: { top: `${100 / 3}%` } },
        { type: 'target', position: Position.Left, id: `${id}-b`, style: { top: `${200 / 3}%` } },
        { type: 'source', position: Position.Right, id: `${id}-result` }
      ]}
    />
  );
};
