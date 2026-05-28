'use client';

import { useState } from 'react';
import {
  LayoutGrid, AlignJustify,
  Palette, Smartphone, HeartHandshake, FolderGit2, Code, Sparkles, Globe, Terminal, Cpu, Layers,
  Github, ExternalLink
} from 'lucide-react';
import ProjectCard from '@/components/ProjectCard/ProjectCard';
import Badge from '@/components/Badge/Badge';
import styles from './ProjectsClient.module.css';

const iconMap = {
  Palette, Smartphone, HeartHandshake, FolderGit2, Code, Sparkles, Globe, Terminal, Cpu, Layers
};

export default function ProjectsClient({ projects }) {
  const [viewMode, setViewMode] = useState('grid');

  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.title}>项目展示</h1>
        <p className={styles.subtitle}>这里有一些我设计、开发的开源项目与产品，让灵感在此落地。</p>
      </div>

      <div className={styles.controls}>
        <div className="layout-toggle">
          <button
            className={`layout-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
          >
            <LayoutGrid size={18} />
          </button>
          <button
            className={`layout-toggle-btn ${viewMode === 'timeline' ? 'active' : ''}`}
            onClick={() => setViewMode('timeline')}
            aria-label="Timeline view"
          >
            <AlignJustify size={18} />
          </button>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyEmoji}>🚀</div>
          <h3>暂无项目</h3>
          <p>项目正在路上，敬请期待！</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      ) : (
        <div className="timeline">
          {projects.map((project) => {
            const DotIcon = iconMap[project.iconName] || FolderGit2;
            return (
              <div key={project.title} className="timeline-item">
                <div className="timeline-dot timeline-dot-primary">
                  <DotIcon className="timeline-dot-icon" />
                </div>
                <div className="duo-card" style={{padding: '20px'}}>
                  <h3 style={{fontSize: '1.15rem', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '8px'}}>{project.title}</h3>
                  <p style={{fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '12px'}}>{project.description}</p>
                  <div style={{display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '16px'}}>
                    {project.tags && project.tags.map(tag => (
                      <Badge key={tag} color="info">{tag}</Badge>
                    ))}
                  </div>
                  <div style={{display: 'flex', gap: '10px'}}>
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="duo-btn" style={{padding: '6px 12px', fontSize: '0.8rem', borderRadius: '10px', display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 700}}>
                        <Github size={14} /> GitHub
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="duo-btn duo-btn-primary" style={{padding: '6px 12px', fontSize: '0.8rem', borderRadius: '10px', display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 700}}>
                        <ExternalLink size={14} /> 预览
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
