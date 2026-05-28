import { 
  Github, 
  ExternalLink,
  Palette, 
  Smartphone, 
  HeartHandshake, 
  FolderGit2, 
  Code, 
  Sparkles, 
  Globe, 
  Terminal, 
  Cpu, 
  Layers 
} from 'lucide-react';
import Badge from '../Badge/Badge';
import styles from './ProjectCard.module.css';

// Predefined safe mapping of popular Lucide icons
const iconMap = {
  Palette,
  Smartphone,
  HeartHandshake,
  FolderGit2,
  Code,
  Sparkles,
  Globe,
  Terminal,
  Cpu,
  Layers
};

export default function ProjectCard({ project }) {
  const { title, description, tags, github, demo, iconName } = project;

  // Dynamically resolve icon from mapping, fallback to FolderGit2
  const IconComponent = iconMap[iconName] || FolderGit2;

  return (
    <div className={`duo-card ${styles.card}`}>
      <div className={styles.header}>
        <div className={styles.iconContainer}>
          <IconComponent size={28} className={styles.icon} />
        </div>
        <div className={styles.headerInfo}>
          <h3 className={styles.title}>{title}</h3>
          <div className={styles.tags}>
            {tags && tags.map(tag => (
              <Badge key={tag} color="info">{tag}</Badge>
            ))}
          </div>
        </div>
      </div>

      <p className={styles.description}>{description}</p>

      <div className={styles.footer}>
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className={`duo-btn ${styles.linkBtn}`}
          >
            <Github size={16} className={styles.btnIcon} />
            GitHub
          </a>
        )}
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className={`duo-btn duo-btn-primary ${styles.linkBtn}`}
          >
            <ExternalLink size={16} className={styles.btnIcon} />
            预览
          </a>
        )}
      </div>
    </div>
  );
}
