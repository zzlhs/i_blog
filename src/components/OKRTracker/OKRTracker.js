import Badge from '../Badge/Badge';
import styles from './OKRTracker.module.css';

export default function OKRTracker({ okrData }) {
  const { title, year, objectives } = okrData;

  // Function to determine progress bar color based on progress percentage
  const getProgressColor = (progress) => {
    if (progress >= 100) return 'green';
    if (progress >= 50) return 'primary';
    if (progress > 0) return 'secondary';
    return 'accent';
  };

  return (
    <div className={`duo-card ${styles.tracker}`}>
      <div className={styles.header}>
        <div className={styles.headerTitle}>
          <span className={styles.starIcon}>🎯</span>
          <h2>{title} ({year})</h2>
        </div>
        <Badge color="accent">OKR 目标管理</Badge>
      </div>

      <div className={styles.objectivesList}>
        {objectives.map((obj, oIdx) => (
          <div key={oIdx} className={styles.objectiveBlock}>
            <div className={styles.objectiveHeader}>
              <span className={styles.objNum}>O{oIdx + 1}</span>
              <h3 className={styles.objTitle}>{obj.title}</h3>
            </div>

            <div className={styles.krList}>
              {obj.keyResults.map((kr, kIdx) => {
                const color = getProgressColor(kr.progress);
                
                return (
                  <div key={kIdx} className={styles.krItem}>
                    <div className={styles.krMeta}>
                      <span className={styles.krTitle}>
                        KR {oIdx + 1}.{kIdx + 1}: {kr.title}
                      </span>
                      <span className={styles.krPercent}>{kr.progress}%</span>
                    </div>

                    <div className={styles.progressContainer}>
                      {/* Outer Progress bar */}
                      <div className={styles.progressBarOuter}>
                        {/* Inner Progress bar */}
                        <div
                          className={`${styles.progressBarInner} ${styles[color]}`}
                          style={{ width: `${kr.progress}%` }}
                        >
                          {kr.progress > 5 && (
                            <div className={styles.progressBarGlow} />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
