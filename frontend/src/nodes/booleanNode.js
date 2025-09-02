// booleanNode.js


import React, { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

const BooleanNode = ({ id }) => {
  const [checked, setChecked] = useState(false);

  return (
    <BaseNode
      id={id}
      label="Boolean"
      fields={[{
        name: 'value',
        label: 'Value',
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

export default BooleanNode;
