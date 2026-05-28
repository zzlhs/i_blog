import { getSortedProjectsData } from '@/lib/projects';
import ProjectsClient from './ProjectsClient';

export const metadata = {
  title: "我的项目 - Brule's Blog",
  description: "展示我开发的开源项目、小工具以及移动应用产品。",
};

export default function ProjectsPage() {
  const projects = getSortedProjectsData();

  return (
    <div className="container">
      <ProjectsClient projects={projects} />
    </div>
  );
}
