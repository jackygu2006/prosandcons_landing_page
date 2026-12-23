import React from 'react';

interface Step {
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    title: 'Pick a topic',
    description:
      'Type anything, tap a hot topic, or upload a screenshot and let AI extract debatable questions from it.',
  },
  {
    title: 'Cast both sides',
    description:
      'Give PRO and CON a role, a personality and a language style, then pick the model that argues each side.',
  },
  {
    title: 'Hear both sides',
    description:
      'AI argues round by round, a judge keeps score, and the next argument waits until you are ready.',
  },
  {
    title: 'Interject or switch sides',
    description:
      'Add your own view at any time. If one side convinces you, tap to switch and keep a record of why.',
  },
];

const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="section alt">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">How it works</span>
          <h2>Four steps to a better decision</h2>
          <p>From a one-line question to a full debate, without setting anything up.</p>
        </div>
        <div className="steps">
          {steps.map((step) => (
            <article className="step" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
