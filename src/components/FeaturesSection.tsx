import React from 'react';
import {
  FiBookmark,
  FiCpu,
  FiImage,
  FiMessageSquare,
  FiRepeat,
  FiUsers,
} from 'react-icons/fi';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <FiMessageSquare aria-hidden="true" />,
    title: 'Any topic, instantly debated',
    description:
      'Type an opinion, a question or a passing thought. PRO and CON take turns, one argument at a time, without repeating themselves or drifting off-topic.',
  },
  {
    icon: <FiUsers aria-hidden="true" />,
    title: 'Cast both sides',
    description:
      'Choose a role, a personality and a language style for each debater: 40 roles, 24 personalities and 22 styles. The same motion can sound completely different.',
  },
  {
    icon: <FiRepeat aria-hidden="true" />,
    title: 'Jump in or switch sides',
    description:
      'You are the audience, not a spectator. Interject at any time, or tap to switch sides and record the exact reason that changed your mind.',
  },
  {
    icon: <FiImage aria-hidden="true" />,
    title: 'Extract topics from screenshots',
    description:
      'Upload a chat, a news story or a web page. The app reads it and suggests debatable questions, so you can start from something real.',
  },
  {
    icon: <FiBookmark aria-hidden="true" />,
    title: 'Save and share debates',
    description:
      'Keep a history of every debate, then share a clean snapshot with the topic, both arguments and the running score — no personal information.',
  },
  {
    icon: <FiCpu aria-hidden="true" />,
    title: 'Multiple AI models',
    description:
      'Pick a different model for each side. Free models are marked in the app; premium models are available to subscribers. We may add models over time.',
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="section alt">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Why Pros And Cons</span>
          <h2>Not just an answer — both sides</h2>
          <p>Seeing an argument debated is often clearer than reading a conclusion.</p>
        </div>
        <div className="cards">
          {features.map((feature) => (
            <article className="card" key={feature.title}>
              <div className="icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
