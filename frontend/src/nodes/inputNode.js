import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';


export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'Input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
      id={id}
      label="Input"
      fields={[
        { name: 'name', label: '', value: currName, onChange: (e) => setCurrName(e.target.value) },
        { name: 'type', label: '', value: inputType, onChange: (e) => setInputType(e.target.value), type: 'select', options: ['Text', 'File'] }
      ]}
      handles={[
        { type: 'source', position: Position.Right, id: `${id}-value` }
      ]}
    />
  );
};
