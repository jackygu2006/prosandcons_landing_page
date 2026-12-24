import React from 'react';
import {
  FiHeadphones,
  FiHeart,
  FiRefreshCw,
  FiSearch,
  FiShield,
  FiUser,
} from 'react-icons/fi';

interface Value {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const values: Value[] = [
  {
    icon: <FiHeadphones aria-hidden="true" />,
    title: 'Hear both sides',
    description: 'Listen to both arguments before you form a judgment.',
  },
  {
    icon: <FiSearch aria-hidden="true" />,
    title: 'Seek what is true',
    description:
      'Start with facts and evidence. Don’t beautify, don’t demonize.',
  },
  {
    icon: <FiRefreshCw aria-hidden="true" />,
    title: 'Stay open',
    description:
      'Hold your view, but let a better reason change it. Changing your mind is not losing.',
  },
  {
    icon: <FiHeart aria-hidden="true" />,
    title: 'Respect',
    description:
      'Argue the point, not the person. A different opinion is not an enemy.',
  },
  {
    icon: <FiUser aria-hidden="true" />,
    title: 'Check yourself',
    description: 'Leave room to examine your own bias.',
  },
  {
    icon: <FiShield aria-hidden="true" />,
    title: 'Our promise',
    description:
      'We don’t decide for you. We help you see the question more clearly.',
  },
];

const MissionSection: React.FC = () => {
  return (
    <section id="mission" className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Why we built this</span>
          <h2>Hear both sides. Then decide.</h2>
          <p>
            Most disputes are not black and white. They come from different
            positions, experiences and scales. Hearing the other side does not
            mean agreeing with it — and understanding is not giving up
            judgment.
          </p>
          <p>
            Pros And Cons uses AI to lay out the strongest case for both sides,
            so you can understand the arguments before you decide — and make a
            clearer, more responsible choice. We want a space that can hold
            disagreement: listen before judging, hold a view without being held
            captive by it, and don’t treat someone with a different opinion as
            an enemy.
          </p>
        </div>
        <div className="cards">
          {values.map((value) => (
            <article className="card" key={value.title}>
              <div className="icon">{value.icon}</div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
        <p className="section-note">
          What we don’t do: decide for you · manufacture conflict or amplify
          emotion · promise a single answer.
        </p>
      </div>
    </section>
  );
};

export default MissionSection;
