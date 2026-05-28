import OKRTracker from '@/components/OKRTracker/OKRTracker';
import styles from './page.module.css';

export const metadata = {
  title: "探索与手记 - Brule's Blog",
  description: "展示年度 OKR 目标管理进度，以及记录零碎想法的手记空间。",
};

export default function NotesPage() {
  // Sample OKR Data
  const okrData = {
    title: "年度自我提升计划",
    year: "2026",
    objectives: [
      {
        title: "技术深度与广度提升",
        keyResults: [
          { title: "深入学习 Next.js 15 并重构个人博客", progress: 100 },
          { title: "使用 Rust 开发并开源一个本地性能分析工具", progress: 40 },
          { title: "Stellar 主题日常维护，解决 80% 社区 Issues", progress: 75 },
        ],
      },
      {
        title: "生活习惯与健康管理",
        keyResults: [
          { title: "每周跑步 3 次，全年累计里程 500 公里", progress: 52 },
          { title: "坚持用『心率管家』记录，周睡眠均值 7.5 小时", progress: 85 },
        ],
      },
      {
        title: "个人创作与技术输出",
        keyResults: [
          { title: "博客保持双周更新，全年产出 24 篇原创文章", progress: 58 },
          { title: "阅读并记录 5 本人文/技术经典书籍的读书手记", progress: 40 },
        ],
      },
    ],
  };

  // Sample Short Notes
  const shortNotes = [
    {
      date: "2026-05-26 14:32",
      content: "重构终于完成了！多邻国风格的 3D 按钮用 CSS `transform: translateY` 实现起来非常简单，但效果拔群，按下去的瞬间爽快感十足。🎉",
    },
    {
      date: "2026-05-18 23:10",
      content: "最近在重温 Hans Zimmer 的《星际穿越》原声带，『Cornfield Chase』真的百听不厌，每次听都觉得在浩瀚宇宙中人类是如此渺小，却又充满探索的勇气。",
    },
    {
      date: "2026-05-10 09:15",
      content: "跑步真的是对抗 INTJ 精神内耗的良药。早起慢跑 5 公里，脑子一下子就清亮了，一天的开发效率极高。🏃‍♂️",
    },
    {
      date: "2026-04-28 17:40",
      content: "产品设计的最高境界是『消除摩擦』，不管是学外语的多邻国，还是写代码的编译器，让人无痛地留下来，才是最难的事情。",
    }
  ];

  return (
    <div className="container">
      <div className={styles.header}>
        <h1 className={styles.title}>探索手记</h1>
        <p className={styles.subtitle}>在这里，我用 OKR 追踪自我的成长，并随手记录日常的灵光一闪。</p>
      </div>

      {/* OKR Section */}
      <section className={styles.section}>
        <OKRTracker okrData={okrData} />
      </section>

      {/* Short Notes Section */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionEmoji}>📝</span>
          <h2>闪念手记</h2>
        </div>

        <div className={styles.notesGrid}>
          {shortNotes.map((note, idx) => (
            <div key={idx} className={`duo-card ${styles.noteCard}`}>
              <div className={styles.noteMeta}>
                <span className={styles.noteDate}>{note.date}</span>
              </div>
              <p className={styles.noteContent}>{note.content}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
