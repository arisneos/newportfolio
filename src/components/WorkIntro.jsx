import React from 'react';

// The second layer of the pinned stage: it grows out of the hero letter's
// hole and settles here (see useZoomThrough). The cards follow in WorkSection.
export default function WorkIntro() {
  return (
    <div className="wrap work-intro">
      <h2 className="section-title">Five problems,<br />one throughline.</h2>
      <p className="section-subtitle">Real before-and-after stories, each with a number attached.</p>
    </div>
  );
}
