import React from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store/store';

const DelayNode = ({ id, data }) => {
  const delay = data.delay || 1000; // default delay in ms
  const updateNodeField = useStore((state) => state.updateNodeField);

  // onChange handler for the delay input field
  const onDelayChange = (evt) => {
    const value = Number(evt.target.value);
    updateNodeField(id, 'delay', value);
  };


  const fields = [
    {
      name: 'delay',
      label: 'Delay (ms)',
      value: delay,
      onChange: onDelayChange,
      type: 'number',
    },
  ];

  // Define input and output
  const handles = [
    {
      id: 'delay-input',
      type: 'target',
      position: 'left',
      style: { borderColor: '#9c7cff', background: '' },
    },
    {
      id: 'delay-output',
      type: 'source',
      position: 'right',
      style: { borderColor: '#9c7cff', background: '' },
    },
  ];

  return <BaseNode id={id} label="Delay Node" fields={fields} handles={handles} />;
};

export default DelayNode;
