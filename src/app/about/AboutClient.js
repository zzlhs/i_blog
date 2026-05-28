'use client';

import { useState } from 'react';
import Badge from '@/components/Badge/Badge';
import { Sparkles, Terminal, Heart, Mail, Github, Compass } from 'lucide-react';
import styles from './AboutClient.module.css';

export default function AboutClient() {
  const [activeTab, setActiveTab] = useState('me');

  const tabs = [
    { id: 'me', name: '关于我', icon: Sparkles, color: 'primary' },
    { id: 'stack', name: '装备库', icon: Terminal, color: 'secondary' },
    { id: 'hobbies', name: '兴趣爱好', icon: Heart, color: 'pink' },
  ];

  const mbtiData = [
    { label: '内向 (Introversion)', value: 93, color: 'primary' },
    { label: '直觉 (Intuition)', value: 72, color: 'secondary' },
    { label: '思考 (Thinking)', value: 80, color: 'accent' },
    { label: '判断 (Judging)', value: 68, color: 'green' },
    { label: '起伏 (Turbulent)', value: 55, color: 'pink' },
  ];

  return (
    <div className={styles.container}>
      {/* Profile Header */}
      <div className={`duo-card ${styles.profileCard}`}>
        <div className={styles.profileHeader}>
          <div className={styles.bigAvatar}>🦉</div>
          <div className={styles.profileInfo}>
            <h2>Brule</h2>
            <p className={styles.mbtiBadge}>
              人格特质: <Badge color="primary">INTJ-T (建筑师)</Badge>
            </p>
            <p className={styles.introText}>
              无字描述
            </p>
          </div>
        </div>

        {/* Contact Links */}
        <div className={styles.contactList}>
          <a href="mailto:example@domain.com" className={`duo-btn ${styles.contactBtn}`}>
            <Mail size={16} />
            邮箱联系
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className={`duo-btn ${styles.contactBtn}`}>
            <Github size={16} />
            GitHub
          </a>
          <a href="/notes" className={`duo-btn duo-btn-primary ${styles.contactBtn}`}>
            <Compass size={16} />
            探索手记
          </a>
        </div>
      </div>

      {/* Tabs Control */}
      <div className={styles.tabsWrapper}>
        <div className={styles.tabs}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`duo-btn ${styles.tabBtn} ${
                  isActive ? `${styles.activeTab} duo-btn-${tab.color}` : ''
                }`}
              >
                <Icon size={16} className={styles.tabIcon} />
                {tab.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Contents */}
      <div className={`duo-card ${styles.contentCard}`}>
        {activeTab === 'me' && (
          <div className={styles.tabContent}>
            <h3>关于我 / Profile</h3>
            <p>我是Brule，一名沉浸在互联网与创意开发世界里的创作者。我相信好产品自己会说话，而好设计能够给冰冷的技术赋予灵魂。</p>
            
            <h4 className={styles.contentSubTitle}>人格倾向评估 (MBTI)</h4>
            <div className={styles.mbtiList}>
              {mbtiData.map((item, idx) => (
                <div key={idx} className={styles.mbtiItem}>
                  <div className={styles.mbtiMeta}>
                    <span className={styles.mbtiLabel}>{item.label}</span>
                    <span className={styles.mbtiVal}>{item.value}%</span>
                  </div>
                  <div className={styles.barOuter}>
                    <div
                      className={`${styles.barInner} ${styles[item.color]}`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'stack' && (
          <div className={styles.tabContent}>
            <h3>装备库 / Tech Stack</h3>
            <p>工欲善其事，必先利其器。这里是我在开发和日常工作中最常用的一些工具和框架：</p>
            
            <div className={styles.stackGrid}>
              <div className={styles.stackCategory}>
                <h4>前端与网页 (Frontend)</h4>
                <ul>
                  <li><strong>Next.js / React</strong>: 现代网页应用开发首选</li>
                  <li><strong>Vanilla CSS / Modules</strong>: 追求极简、高性能与纯粹控制</li>
                  <li><strong>JavaScript (ES6+)</strong>: 逻辑实现基石</li>
                </ul>
              </div>

              <div className={styles.stackCategory}>
                <h4>移动开发 (Mobile iOS)</h4>
                <ul>
                  <li><strong>Swift / SwiftUI</strong>: 原生 iOS 开发，追求卓越动画反馈</li>
                  <li><strong>CocoaPods / Swift Package Manager</strong>: 依赖包管理</li>
                </ul>
              </div>

              <div className={styles.stackCategory}>
                <h4>工具与设备 (Gear & Tools)</h4>
                <ul>
                  <li><strong>Visual Studio Code</strong>: 轻量级网页开发利器</li>
                  <li><strong>Xcode</strong>: iOS 应用开发必备</li>
                  <li><strong>Git / GitHub</strong>: 绝佳的版本控制与协作平台</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'hobbies' && (
          <div className={styles.tabContent}>
            <h3>兴趣爱好 / Interests</h3>
            <p>在代码之外，我有着这些让我保持元气与灵感的日常爱好：</p>
            
            <div className={styles.hobbyList}>
              <div className={styles.hobbyItem}>
                <span className={styles.hobbyEmoji}>🎵</span>
                <div>
                  <strong>音乐欣赏</strong>
                  <p>喜欢史诗感、叙事感强的管弦乐和电影原声带，Hans Zimmer 和 Two Steps From Hell 是我的最爱。</p>
                </div>
              </div>

              <div className={styles.hobbyItem}>
                <span className={styles.hobbyEmoji}>🏃‍♂️</span>
                <div>
                  <strong>慢跑健身</strong>
                  <p>每周跑步 3 次。跑步不仅能带来身体的轻松，更是我整理思绪、抵御精神内耗的冥想方式。</p>
                </div>
              </div>

              <div className={styles.hobbyItem}>
                <span className={styles.hobbyEmoji}>🎮</span>
                <div>
                  <strong>魔兽世界 / 怀旧探索</strong>
                  <p>老玩家，热衷于在艾泽拉斯的大陆上垂钓、探索未知地图与副本故事。</p>
                </div>
              </div>

              <div className={styles.hobbyItem}>
                <span className={styles.hobbyEmoji}>📸</span>
                <div>
                  <strong>摄影记录</strong>
                  <p>喜欢记录街头冷色调的光影，捕捉那些一瞬即逝的生活剪影。</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
