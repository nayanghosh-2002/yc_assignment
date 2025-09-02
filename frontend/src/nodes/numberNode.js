import React, { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

const NumberNode = ({ id }) => {
  const [value, setValue] = useState(10);

  const handleChange = (e) => {
    const newValue = Number(e.target.value);
    console.log('NumberNode value changed to:', newValue);
    setValue(newValue);
  };

  return (
    <BaseNode
      id={id}
      label="Number"
      fields={[
        {
          name: 'value',
          label: 'Value',
          type: 'number',
          value: value,
          onChange: handleChange,
        },
      ]}
      handles={[
        { id: 'output', type: 'source', position: Position.Right }
      ]}
    />
  );
};

export default NumberNode;
