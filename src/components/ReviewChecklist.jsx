import React, { useState } from 'react';

const ReviewChecklist = ({ points }) => {
  const [checkedItems, setCheckedItems] = useState({});

  const toggleCheck = (id) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const progress = points.length === 0 ? 0 : Math.round((Object.values(checkedItems).filter(Boolean).length / points.length) * 100);

  return (
    <div className="review-checklist">
      <div className="checklist-header">
        <h3>Review Form & Checklist</h3>
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
        <span className="progress-text">{progress}% Completed</span>
      </div>
      <div className="checklist-items">
        {points.map((point) => (
          <div 
            key={point.id} 
            className={`checklist-item ${checkedItems[point.id] ? 'checked' : ''}`}
            onClick={() => toggleCheck(point.id)}
          >
            <div className="checkbox">
              {checkedItems[point.id] && <span className="checkmark">✔</span>}
            </div>
            <div className="item-content">
              <div className="item-header">
                <h4>{point.label}</h4>
                {point.negotiability && (
                  <span className={`badge badge-${point.negotiability}`}>
                    {point.negotiability === 'strict' ? 'Strict' : 'Flexible'}
                  </span>
                )}
              </div>
              <p>{point.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewChecklist;
