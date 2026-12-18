import React, { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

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
    a: 'The app is available for iPhone, iPad and Android, in English, 简体中文 and 繁體中文. It follows your device language.',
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
  const [open, setOpen] = useState<number | null>(0);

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
    <section id="faq" className="py-20 bg-white dark:bg-dark-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Frequently asked questions
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Everything you might want to know before your first debate.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-card"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
                >
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">
                    {item.q}
                  </span>
                  <FiChevronDown
                    className={`w-5 h-5 shrink-0 text-gray-500 dark:text-gray-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
