import Image from 'next/image';
import { Building2, Github, GraduationCap, Linkedin, Mail, MapPin, type LucideIcon } from 'lucide-react';
import { profile } from '@/data/profile';
import { PersonalInterests } from './personal-interests';
import { TravelMap } from './travel-map';

const actionIcons: Record<string, LucideIcon> = {
  Email: Mail,
  GitHub: Github,
  'Google Scholar': GraduationCap,
  LinkedIn: Linkedin,
};

const shortActionLabels: Record<string, string> = {
  'Google Scholar': 'Scholar',
};

const researchTopics = [
  'LLM Post-Training',
  'Reinforcement Learning',
  'Agent Systems',
  'Agent Memory',
] as const;

export function ProfileSidebar() {
  return (
    <aside className="profile-sidebar" aria-label="Profile and contact information">
      <div className="profile-card">
        <div className="portrait-wrap">
          <div className="sidebar-portrait">
            <Image
              src={profile.portrait.src}
              alt={profile.portrait.alt}
              width={1254}
              height={1254}
              priority
            />
          </div>
        </div>
        <div className="sidebar-profile-copy">
          <h1>{profile.name}</h1>
          <p className="sidebar-role">{profile.role}</p>
        </div>
        <div className="profile-details">
          <dl className="profile-facts">
            {profile.facts
              .filter((fact) => ['COMPANY', 'LOCATION'].includes(fact.label))
              .map((fact) => {
                const Icon = fact.label === 'COMPANY' ? Building2 : MapPin;
                return (
                  <div key={fact.label}>
                    <dt>
                      <Icon size={15} aria-hidden="true" />
                      <span className="visually-hidden">{fact.label}</span>
                    </dt>
                    <dd>{fact.value}</dd>
                  </div>
                );
              })}
          </dl>
          <nav className="profile-links" aria-label="Profile links">
            {profile.actions.map((action) => {
              const Icon = actionIcons[action.label];
              const external = action.href.startsWith('http');
              const displayLabel = shortActionLabels[action.label] ?? action.label;
              return (
                <a
                  href={action.href}
                  key={action.label}
                  aria-label={action.label}
                  title={action.label}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{displayLabel}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="sidebar-panel">
        <span className="sidebar-panel-label">Research Focus</span>
        <ul className="sidebar-topics" aria-label="Research topics">
          {researchTopics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>

      <PersonalInterests>
        <TravelMap />
      </PersonalInterests>
    </aside>
  );
}
