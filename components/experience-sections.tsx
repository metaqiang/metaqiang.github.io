import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { honors } from '@/data/honors';
import { siteLinks } from '@/data/profile';
import { SectionHeader } from './section-header';

export function ExperienceSection() {
  return (
    <section
      className="content-section experience-section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <SectionHeader title="Experience" index="03" id="experience-title" />
      <div className="institution-list">
        <article className="institution-row">
          <div className="institution-logo">
            <Image
              className="logo-alibaba"
              src="/institutions/alibaba.png"
              alt="Alibaba Group logo"
              width={2072}
              height={266}
            />
          </div>
          <div className="institution-body">
            <div className="institution-meta">
              <h3>
                <a href={siteLinks.alibaba} target="_blank" rel="noreferrer">
                  Alibaba Group
                  <ArrowUpRight size={15} aria-hidden="true" style={{ opacity: 0.45 }} />
                </a>
              </h3>
              <span className="date-label">
                <time dateTime="2025-10">Oct 2025</time> —{' '}
                <span className="current-label">Present</span>
              </span>
            </div>
            <p className="institution-role">
              Machine Learning Engineer <span>· Hangzhou, China</span>
            </p>
            <p className="institution-description">
              Conducting applied research on LLM agent systems and post-training, spanning
              multi-task RL curricula, on-policy distillation, scalable skill routing, and
              budget-aware context management for long-horizon reasoning.
            </p>
          </div>
        </article>
        <article className="institution-row">
          <div className="institution-logo">
            <Image
              className="logo-huawei"
              src="/institutions/huawei.png"
              alt="Huawei logo"
              width={266}
              height={60}
            />
          </div>
          <div className="institution-body">
            <div className="institution-meta">
              <h3>
                <a href={siteLinks.huawei} target="_blank" rel="noreferrer">
                  Huawei
                  <ArrowUpRight size={15} aria-hidden="true" style={{ opacity: 0.45 }} />
                </a>
              </h3>
              <span className="date-label">
                <time dateTime="2023-06">Jun 2023</time> —{' '}
                <time dateTime="2025-10">Oct 2025</time>
              </span>
            </div>
            <p className="institution-role">
              Machine Learning Engineer <span>· Shenzhen, China</span>
            </p>
            <p className="institution-description">
              Developed core training capabilities for{' '}
              <a href={siteLinks.mindSpore} target="_blank" rel="noreferrer">
                MindSpore
              </a>{' '}
              (open-source deep learning framework) and{' '}
              <a href={siteLinks.mindRlhf} target="_blank" rel="noreferrer">
                MindRLHF
              </a>{' '}
              (large-scale RLHF post-training framework), and built the MetaERP agent for automated
              financial invoice reconciliation and validation.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section
      className="content-section education-section"
      id="education"
      aria-labelledby="education-title"
    >
      <SectionHeader title="Education" index="04" id="education-title" />
      <div className="institution-list">
        <article className="institution-row">
          <div className="institution-logo institution-logo-square">
            <Image
              src="/institutions/tianjin-university-emblem.png"
              alt="Tianjin University emblem"
              width={96}
              height={96}
            />
          </div>
          <div className="institution-body">
            <div className="institution-meta">
              <h3>Tianjin University</h3>
              <span className="date-label">
                <time dateTime="2020">2020</time> — <time dateTime="2023">2023</time>
              </span>
            </div>
            <p className="institution-role">
              M.Sc. in Computer Science &amp; Technology <span>· Tianjin, China</span>
            </p>
            <p className="institution-description">
              Advised by{' '}
              <a href={siteLinks.jianyeHaoScholar} target="_blank" rel="noreferrer">
                Prof. Jianye Hao
              </a>{' '}
              · Research in deep, transfer, and multi-task reinforcement learning.
            </p>
          </div>
        </article>
        <article className="institution-row">
          <div className="institution-logo institution-logo-square">
            <Image
              src="/institutions/tiangong-university-emblem.png"
              alt="Tiangong University emblem"
              width={96}
              height={96}
            />
          </div>
          <div className="institution-body">
            <div className="institution-meta">
              <h3>Tiangong University</h3>
              <span className="date-label">
                <time dateTime="2016-09">2016</time> — <time dateTime="2020-06">2020</time>
              </span>
            </div>
            <p className="institution-role">
              B.Eng. in Computer Science &amp; Technology <span>· Tianjin, China</span>
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

export function HonorsSection() {
  return (
    <section
      className="content-section honors-section"
      id="honors"
      aria-labelledby="honors-title"
    >
      <SectionHeader title="Selected Honors & Awards" index="05" id="honors-title" />
      <div className="honors-list">
        {honors.map((honor) => (
          <article className="honor-row" key={honor.id}>
            <time className="honor-year" dateTime={String(honor.year)}>
              {honor.year}
            </time>
            <div className="honor-copy">
              <h3>{honor.title}</h3>
            </div>
            <div className="honor-recognition">
              <span className={`honor-level honor-${honor.level.toLowerCase()}`}>
                {honor.level}
              </span>
              <span className="honor-distinction">{honor.distinction}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
