import { useState, useEffect } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import styles from './ArchitectureFlow.module.css';

/**
 * Interactive 3-layer system architecture flow diagram for ProjectDetail.
 * Allows visitors to inspect each layer's role and technologies.
 */
export default function ArchitectureFlow({ flow }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [flow]);

  if (!flow || flow.length === 0) return null;

  const activeNode = flow[activeIndex] || flow[0];

  return (
    <div className={styles.flowContainer}>
      <div className={styles.nodesRow} role="tablist" aria-label="System Architecture Layers">
        {flow.map((node, index) => {
          const isActive = index === activeIndex;
          return (
            <div key={node.layer} className={styles.nodeGroup}>
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.nodeCard} ${isActive ? styles.nodeActive : ''}`}
                onClick={() => setActiveIndex(index)}
              >
                <span className={styles.nodeStep}>
                  0{index + 1} · {node.layer}
                </span>
                <span className={styles.nodeTitle}>{node.title}</span>
              </button>

              {index < flow.length - 1 && (
                <span className={styles.connectorArrow} aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className={styles.detailPanel} role="tabpanel">
        <div className={styles.detailHeader}>
          <span className={styles.detailBadge}>
            <Layers size={13} />
            <span>{activeNode.layer} Layer</span>
          </span>
          <div className={styles.techPills}>
            {activeNode.tech.map((item) => (
              <span key={item} className={styles.techPill}>
                {item}
              </span>
            ))}
          </div>
        </div>
        <p className={styles.detailRole}>{activeNode.role}</p>
      </div>
    </div>
  );
}
