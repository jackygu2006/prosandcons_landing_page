import React from 'react';
import { FiEdit3, FiUsers, FiMessageSquare } from 'react-icons/fi';

interface Step {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

const steps: Step[] = [
  {
    number: '01',
    icon: <FiEdit3 className="w-7 h-7" />,
    title: 'Pick a topic',
    description:
      'Type anything, tap a hot topic, or upload a screenshot and let AI extract debatable questions from it.',
    color: 'from-neon-blue to-blue-600',
  },
  {
    number: '02',
    icon: <FiUsers className="w-7 h-7" />,
    title: 'Cast both sides',
    description:
      'Give Pro and Con a role, a personality and a language style, then pick the model that argues each side.',
    color: 'from-neon-purple to-purple-600',
  },
  {
    number: '03',
    icon: <FiMessageSquare className="w-7 h-7" />,
    title: 'Hear both sides',
    description:
      'AI argues round by round, a judge keeps score, and you can save, share or switch sides at any time.',
    color: 'from-neon-pink to-pink-600',
  },
];

const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 bg-gray-50 dark:bg-dark-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              How it works
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            From a one-line question to a full debate in three steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative p-8 bg-white dark:bg-dark-bg rounded-2xl border border-gray-200 dark:border-dark-border shadow-lg"
            >
              <div className="flex items-center justify-between mb-6">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${step.color} text-white`}>
                  {step.icon}
                </div>
                <span className="text-4xl font-bold bg-gradient-to-r from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-600 bg-clip-text text-transparent">
                  {step.number}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">{step.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
