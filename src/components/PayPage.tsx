import React, { useEffect, useState } from 'react';

declare global {
  interface Window {
    Paddle?: any;
  }
}

const API = 'https://ios-api.prosandcons.ai/api';

/**
 * Paddle Checkout 落地页（默认支付链接）。
 *
 * Paddle 的 checkout.url = 这个地址 + `?_ptxn=txn_...`。
 * 读 `_ptxn` → 加载 Paddle.js → Initialize(client_token) → Checkout.open({ transactionId })。
 * client token 与 environment 由 `/payment/paddle/plans` 下发（公开值，设计如此）。
 */
const PayPage: React.FC = () => {
  const [state, setState] = useState<'loading' | 'ready' | 'error' | 'done'>('loading');
  const [message, setMessage] = useState('');
  const [returnToPwa, setReturnToPwa] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setReturnToPwa(params.get('return') === 'pwa');
    const ptxn = params.get('_ptxn');
    if (!ptxn) {
      setState('error');
      setMessage('Missing transaction. Please go back to the app and tap Subscribe again.');
      return;
    }

    let cancelled = false;

    const boot = async () => {
      try {
        const res = await fetch(`${API}/payment/paddle/plans`);
        const data = await res.json();
        if (cancelled) return;
        const token = data.client_token;
        if (!data.enabled || !token) {
          setState('error');
          setMessage('Subscriptions are not available right now. Please try again later.');
          return;
        }
        window.Paddle = window.Paddle || {};
        window.Paddle.Environment?.set?.(data.environment === 'live' ? 'production' : 'sandbox');
        window.Paddle.Initialize({
          token,
          eventCallback: (ev: any) => {
            const name = ev?.name || ev?.event?.name || '';
            if (name === 'checkout.completed') {
              setState('done');
            }
          },
        });
        window.Paddle.Checkout?.open({ transactionId: ptxn });
        setState('ready');
      } catch (e) {
        setState('error');
        setMessage('Could not start the checkout. Please check your connection and try again.');
      }
    };

    const existing = document.querySelector('script[data-paddle-js]') as HTMLScriptElement | null;
    if (existing) {
      boot();
    } else {
      const script = document.createElement('script');
      script.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
      script.async = true;
      script.dataset.paddleJs = '1';
      script.onload = boot;
      script.onerror = () => {
        setState('error');
        setMessage('Could not load the payment page. Please try again.');
      };
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-dark-bg pt-24 pb-16 px-6">
      <div className="max-w-xl mx-auto text-center">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Pros And Cons Pro</h1>
        {state === 'loading' && <p className="text-gray-600 dark:text-gray-300">Loading checkout…</p>}
        {state === 'ready' && (
          <p className="text-gray-600 dark:text-gray-300">Checkout is opening… If nothing happens, reload this page.</p>
        )}
        {state === 'done' && (
          <p className="text-gray-600 dark:text-gray-300">
            Payment complete. Your subscription will activate automatically.{' '}
            {returnToPwa
              ? 'Return to the web app to keep going.'
              : 'You can now close this page and return to the app.'}
          </p>
        )}
        {returnToPwa && (
          <a
            href="https://app.prosandcons.ai/paywall?paddle=return"
            className="inline-block mt-6 px-5 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black font-semibold"
          >
            返回 AI开杠 · Back to AI开杠
          </a>
        )}
        {state === 'error' && (
          <div>
            <p className="text-red-600 dark:text-red-400 mb-2">{message}</p>
            <button
              className="px-4 py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PayPage;
