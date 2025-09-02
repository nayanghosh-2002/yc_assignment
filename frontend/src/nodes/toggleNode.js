// toggleNode.js


import React, { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

const ToggleNode = ({ id }) => {
  const [checked, setChecked] = useState(true);

  return (
    <BaseNode
      id={id}
      className="toggle"
      label="Toggle"
      fields={[{
        name: 'toggle',
        label: 'On/Off',
        type: 'checkbox',
        value: checked,
        onChange: (e) => setChecked(e.target.checked),
      }]}
      handles={[
        { id: 'output', type: 'source', position: Position.Right }
      ]}
    />
  );
};

export default ToggleNode;