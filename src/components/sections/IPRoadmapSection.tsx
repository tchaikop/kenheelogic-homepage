import type { CSSProperties } from 'react';

import { ipRoadmap } from '../../data/ipRoadmap';

export function IPRoadmapSection() {
  return (
    <section className="section" id={ipRoadmap.sectionId} aria-labelledby="roadmap-title">
      <div className="section-heading roadmap-heading">
        <p className="eyebrow">{ipRoadmap.eyebrow}</p>
        <h2 id="roadmap-title">{ipRoadmap.title}</h2>
        <p>{ipRoadmap.description}</p>
      </div>

      <div className="engine-panorama" aria-label="특허 자동화 엔진 흐름">
        <div className="engine-panorama__grid" aria-hidden="true" />
        <div className="engine-panorama__beam" aria-hidden="true" />
        <div className="engine-panorama__nodes">
          {ipRoadmap.flow.map((label, index) => (
            <div className="engine-node" key={label} style={{ '--node-index': index } as CSSProperties}>
              <span className="engine-node__pulse" aria-hidden="true" />
              <span className="engine-node__label">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="engine-demo-card">
        <div>
          <p className="engine-caption">{ipRoadmap.caption}</p>
          <span className="engine-demo-label">{ipRoadmap.demo.label}</span>
          <h3>{ipRoadmap.demo.title}</h3>
          <p>{ipRoadmap.demo.description}</p>
        </div>
        <a className="engine-demo-link" href={ipRoadmap.demo.url} target="_blank" rel="noreferrer">
          {ipRoadmap.demo.buttonText}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
