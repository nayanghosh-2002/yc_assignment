// toolbar.js
import { DraggableNode } from './draggableNode';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRightToBracket,  // Input
  faBrain,                // LLM
  faArrowRightFromBracket,// Output
  faFont,                 // Text
  faSquareRootAlt,        // Math
  faToggleOn,             // Toggle 
  faHashtag,              // Number 
  faCheckCircle,           // Boolean 
  faHourglassHalf            // Delay
} from '@fortawesome/free-solid-svg-icons';

export const PipelineToolbar = () => {
  return (
    <div style={{ padding: '10px' }}>
      <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        <DraggableNode
          type="customInput"
          label={<><FontAwesomeIcon icon={faArrowRightToBracket} className="node-icon" /> Input</>}
        />
        <DraggableNode
          type="llm"
          label={<><FontAwesomeIcon icon={faBrain} className="node-icon" /> LLM</>}
        />
        <DraggableNode
          type="customOutput"
          label={<><FontAwesomeIcon icon={faArrowRightFromBracket} className="node-icon" /> Output</>}
        />
        <DraggableNode
          type="text"
          label={<><FontAwesomeIcon icon={faFont} className="node-icon" /> Text</>}
        />

        {/* New nodes  */}

        
        <DraggableNode
          type="mathNode"
          label={<><FontAwesomeIcon icon={faSquareRootAlt} className="node-icon" /> Math</>}
        />
        
        <DraggableNode
          type="booleanNode"
          label={<><FontAwesomeIcon icon={faCheckCircle} className="node-icon" /> Boolean</>}
        />
        <DraggableNode
          type="delayNode"
          label={<><FontAwesomeIcon icon={faHourglassHalf} className="node-icon" /> Delay</>}
        />

        <DraggableNode
          type="numberNode"
          label={<><FontAwesomeIcon icon={faHashtag} className="node-icon" /> Number</>}
        />
        <DraggableNode
          type="toggleNode"
          label={<><FontAwesomeIcon icon={faToggleOn} className="node-icon" /> Toggle</>}
        />
      </div>
    </div>
  );
};
