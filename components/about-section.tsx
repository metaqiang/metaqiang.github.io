import { siteLinks } from '@/data/profile';
import { SectionHeader } from './section-header';

export function AboutSection() {
  return (
    <section className="about content-section" id="about" aria-labelledby="about-title">
      <SectionHeader title="About" index="01" id="about-title" />
      <div className="about-card">
        <p className="about-tagline">
          Agents that reason, remember, <span className="about-accent">and improve.</span>
        </p>
        <div className="about-copy">
          <p>
            I am a Machine Learning Engineer at{' '}
            <a href={siteLinks.alibaba} target="_blank" rel="noreferrer">
              Alibaba Group
            </a>
            , where my work centers on <strong>LLM post-training</strong>,{' '}
            <strong>agent memory</strong>, and <strong>reliable long-horizon task execution</strong>.
            Across reinforcement learning, on-policy distillation, and agent system design, I study
            how language models can allocate training compute effectively, follow complex
            multi-constraint instructions, and operate reliably over extended horizons.
          </p>
          <p>
            Previously at{' '}
            <a href={siteLinks.huawei} target="_blank" rel="noreferrer">
              Huawei
            </a>
            , I contributed to large-scale training infrastructure for{' '}
            <a href={siteLinks.mindSpore} target="_blank" rel="noreferrer">
              MindSpore
            </a>{' '}
            and{' '}
            <a href={siteLinks.mindRlhf} target="_blank" rel="noreferrer">
              MindRLHF
            </a>
            , and developed the MetaERP agent for automated invoice reconciliation and validation.
          </p>
          <p>
            I earned my M.Sc. in Computer Science and Technology from Tianjin University under the
            supervision of{' '}
            <a href={siteLinks.jianyeHaoScholar} target="_blank" rel="noreferrer">
              Prof. Jianye Hao
            </a>
            . My graduate research investigated deep, transfer, and multi-task reinforcement
            learning, focusing on sample efficiency, integrating human prior knowledge, and learning
            shared representations across tasks.
          </p>
        </div>
      </div>
    </section>
  );
}
