import AboutClient from './AboutClient';

export const metadata = {
  title: "关于我 - Brule's Blog",
  description: "了解我的教育背景、开发经历、MBTI个性特质以及兴趣爱好。",
};

export default function AboutPage() {
  return (
    <div className="container">
      <AboutClient />
    </div>
  );
}
