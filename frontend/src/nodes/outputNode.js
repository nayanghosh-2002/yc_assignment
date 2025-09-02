import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'Output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      label="Output"
      fields={[
        { name: 'name', label: '', value: currName, onChange: (e) => setCurrName(e.target.value) },
        { name: 'type', label: '', value: outputType, onChange: (e) => setOutputType(e.target.value), type: 'select', options: ['Text', 'Image'] }
      ]}
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-value` }
      ]}
    />
  );
};
