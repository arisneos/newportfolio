import React from 'react';
import WorkGrid from './WorkGrid';

// The heading lives in WorkIntro, inside the pinned zoom stage; this is the
// cards that scroll in right after the stage releases.
export default function WorkSection() {
  return (
    <section className="section work">
      <div className="wrap">
        <WorkGrid />
      </div>
    </section>
  );
}
