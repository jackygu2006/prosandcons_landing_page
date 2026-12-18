import React from 'react';

interface Shot {
  src: string;
  title: string;
  caption: string;
}

const shots: Shot[] = [
  {
    src: '/screenshots/debate.jpg',
    title: 'Live debate',
    caption: 'Two AI debaters argue round by round, with a running scoreboard.',
  },
  {
    src: '/screenshots/topic-setup.jpg',
    title: 'Pick a topic',
    caption: 'Type it, tap a hot topic, or extract one from a screenshot.',
  },
  {
    src: '/screenshots/role-picker.jpg',
    title: 'Cast the debate',
    caption: '40 roles, 24 personalities and 22 language styles to choose from.',
  },
  {
    src: '/screenshots/history.jpg',
    title: 'Save your debates',
    caption: 'History keeps your past debates so you can revisit them any time.',
  },
];

const ScreenshotsSection: React.FC = () => {
  return (
    <section id="screenshots" className="py-20 bg-white dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              See it in action
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A real look at the app: set up a debate, cast both sides, and watch the arguments unfold.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {shots.map((shot) => (
            <div key={shot.title} className="flex flex-col items-center">
              <div className="w-full max-w-[280px] overflow-hidden rounded-[2rem] border border-gray-200 dark:border-dark-border bg-gray-100 dark:bg-dark-card shadow-2xl">
                <img
                  src={shot.src}
                  alt={shot.title}
                  loading="lazy"
                  className="w-full h-auto block"
                />
              </div>
              <div className="mt-5 text-center">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{shot.title}</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 max-w-xs mx-auto leading-relaxed">
                  {shot.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScreenshotsSection;
