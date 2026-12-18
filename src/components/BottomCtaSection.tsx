import React from 'react';
import { FiArrowRight } from 'react-icons/fi';

const BottomCtaSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-dark-bg dark:via-gray-900 dark:to-dark-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          <span className="bg-gradient-to-r from-gray-900 via-neon-blue to-neon-purple dark:from-white dark:via-neon-blue dark:to-neon-purple bg-clip-text text-transparent">
            Ready to hear both sides?
          </span>
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
          Ask anything, pick your debaters, and let the arguments run. See what you think once you have heard both sides.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <a
            href="https://app.prosandcons.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-neon-blue/25 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
          >
            <span className="text-lg">Try for Free</span>
            <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          <div className="text-sm text-gray-500 dark:text-gray-400">No credit card required</div>
        </div>
      </div>
    </section>
  );
};

export default BottomCtaSection;
