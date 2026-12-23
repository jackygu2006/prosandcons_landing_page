import React from 'react';

interface QA {
  q: string;
  a: string;
}

const faqs: QA[] = [
  {
    q: 'Is Pros And Cons free?',
    a: 'New accounts get a 3-day free trial with up to 30 AI replies per day. After the trial, a subscription is required to keep using the app. Plans and prices are shown in the app before you subscribe.',
  },
  {
    q: 'Which platforms and languages are supported?',
    a: 'The app is available for iPhone, iPad, Android and the web, in English, 简体中文 and 繁體中文. It follows your device language.',
  },
  {
    q: 'Which AI models does it use?',
    a: 'The app uses leading large language models through an OpenAI-compatible API. Free models are marked in the app; some models are available to subscribers only. We may add or change models over time.',
  },
  {
    q: 'Do you keep my conversations?',
    a: 'Only debates you save to History are stored on our servers. You can delete a saved debate at any time, and deleting your account deletes all of them. Screenshots you use for topic extraction are not stored.',
  },
  {
    q: 'Do you train AI models on my data?',
    a: 'No. Your topic, persona settings and messages are sent to a third-party model provider only to generate the next reply for your debate.',
  },
  {
    q: 'Do you show ads or track me?',
    a: 'No. There are no ads, no analytics SDK and no cross-app or cross-site tracking. We do not use the advertising identifier (IDFA on iOS or the advertising ID on Android).',
  },
  {
    q: 'How do I cancel my subscription?',
    a: 'Subscriptions are handled by the App Store on iOS and by Google Play on Android. You can cancel in your store account settings. Cancelling stops future charges and you keep access until the end of the period you have paid for.',
  },
  {
    q: 'How do I delete my account?',
    a: 'In the app, open Settings → Delete account. This deletes your account, saved debates and usage records. You can also email us at guqianfeng@gmail.com.',
  },
  {
    q: "Can I trust the AI's answers?",
    a: 'Treat them as a debate exercise, not as professional advice. AI output can be inaccurate, incomplete or biased — verify anything important independently.',
  },
];

const FAQSection: React.FC = () => {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <section id="faq" className="section alt">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">FAQ</span>
          <h2>Frequently asked questions</h2>
          <p>Everything you might want to know before your first debate.</p>
        </div>
        <div className="faq">
          {faqs.map((item, index) => (
            <details key={item.q} open={index === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
