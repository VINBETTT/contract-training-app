import React from 'react';
import { Link } from 'react-router-dom';

const ContractCard = ({ contract }) => {
  return (
    <div className="contract-card">
      <div className="card-header">
        <h2>{contract.title}</h2>
      </div>
      <div className="card-body">
        <p>{contract.description}</p>
        <Link to={`/training/${contract.id}`} className="btn-primary">
          Start Training
        </Link>
      </div>
    </div>
  );
};

export default ContractCard;
