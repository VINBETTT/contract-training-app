import React from 'react';
import ContractCard from '../components/ContractCard';
import { contractsData } from '../data/contractsData';

const Home = () => {
  const contracts = Object.values(contractsData);

  return (
    <div className="home-page container">
      <header className="page-header">
        <h1>Contract Review Academy</h1>
        <p>Master the essentials of contract review. Select a module below to begin your training.</p>
      </header>
      
      <div className="contracts-grid">
        {contracts.map(contract => (
          <ContractCard key={contract.id} contract={contract} />
        ))}
      </div>

      <div className="home-notes glass-panel">
        <h3>📄 Submission Notes</h3>
        <p>Please remember: any <strong>Consulting Agreement</strong>, <strong>Work Order</strong>, and <strong>MSA</strong> must be submitted together with a fully filled out <strong>Contract Review Form</strong>.</p>
        <p style={{ marginTop: '0.5rem' }}>Additionally, for any general legal language that we are unsure about, it is strongly recommended to have it reviewed by our legal consultant, <strong>Thomson Hine (TH)</strong>.</p>
      </div>
    </div>
  );
};

export default Home;
