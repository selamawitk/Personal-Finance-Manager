import React from 'react';
import { ProgressBar as BootstrapProgressBar, OverlayTrigger, Tooltip } from 'react-bootstrap';

const ProgressBar = ({ id, saved, goal }) => {
  const percent = Math.min(100, Math.round((saved / goal) * 100));

  return (
    <OverlayTrigger
      placement="top"
      overlay={<Tooltip id={`tooltip-${id}`}>${saved}</Tooltip>}
    >
      <BootstrapProgressBar now={percent} variant="success" />
    </OverlayTrigger>
  );
};

export default ProgressBar;
