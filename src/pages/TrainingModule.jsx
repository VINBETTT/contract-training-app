import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { contractsData } from '../data/contractsData';
import ReviewChecklist from '../components/ReviewChecklist';

const TrainingModule = () => {
  const { id } = useParams();
  const contract = contractsData[id];

  if (!contract) {
    return (
      <div className="container">
        <h2>Module not found</h2>
        <Link to="/">Return to Home</Link>
      </div>
    );
  }

  return (
    <div className="training-module">
      <header className="module-header glass-panel">
        <div className="header-content">
          <Link to="/" className="back-link">← Back to Dashboard</Link>
          <h2>{contract.title} Training</h2>
          <p>{contract.description}</p>
        </div>
      </header>

      <div className="split-view container">
        <div className="document-pane glass-panel">
          <h3>Sample Document</h3>
          <div className="mock-document">
            {contract.mockText.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
        
        <div className="checklist-pane glass-panel">
          <ReviewChecklist points={contract.points} />
        </div>
      </div>
    </div>
  );
};

export default TrainingModule;
