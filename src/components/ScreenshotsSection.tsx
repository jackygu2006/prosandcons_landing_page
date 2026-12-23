import React from 'react';

interface Shot {
  src: string;
  title: string;
  caption: string;
  alt: string;
}

const shots: Shot[] = [
  {
    src: '/screenshots/topic-setup.jpg',
    title: 'Pick a topic',
    caption: 'Type it, tap a hot topic, or extract one from a screenshot.',
    alt: 'Pick a debate topic in the app',
  },
  {
    src: '/screenshots/role-picker.jpg',
    title: 'Cast both sides',
    caption: 'Give PRO and CON a role, personality and language style.',
    alt: 'Choose roles and personalities in the app',
  },
  {
    src: '/screenshots/debate.jpg',
    title: 'Hear both sides',
    caption: 'Two AI debaters argue round by round, with a running scoreboard.',
    alt: 'A live AI debate in the app',
  },
];

const ScreenshotsSection: React.FC = () => {
  return (
    <section id="screenshots" className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Screenshots</span>
          <h2>See it in action</h2>
          <p>A real look at the app: set up a debate, cast both sides, and watch the arguments unfold.</p>
        </div>
        <div className="shots">
          {shots.map((shot) => (
            <figure className="shot" key={shot.title}>
              <div className="frame">
                <img src={shot.src} alt={shot.alt} loading="lazy" />
              </div>
              <figcaption>
                <strong>{shot.title}</strong>
                <span>{shot.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScreenshotsSection;
