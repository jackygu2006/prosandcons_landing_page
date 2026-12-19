import React from 'react';
import { A, Callout, Email, Ext, H2, H3, LegalShell, LI, P, UL } from './legal/Legal';

const RefundPolicy: React.FC = () => {
  return (
    <LegalShell
      title="Refund Policy"
      effective="December 19, 2026"
      updated="December 19, 2026"
      intro={
        <Callout>
          <p>
            <strong>Short version:</strong> Pros And Cons Pro is a subscription sold through
            three different payment channels. Where you bought it decides who issues the
            refund: Apple for the App Store, Google for Google Play, and Paddle (our merchant
            of record) for subscriptions bought on the web from our Android APK.
          </p>
        </Callout>
      }
    >
      <P>
        This Refund Policy applies to subscriptions to Pros And Cons Pro (“we”, “us”,
        “our”). It should be read together with our{' '}
        <A to="/terms">Terms of Service</A> and <A to="/privacy">Privacy Policy</A>.
      </P>

      <H2 id="channels">1. Which channel did you buy from?</H2>
      <UL>
        <LI>
          <strong>iOS app — App Store:</strong> the purchase is handled by Apple. Refunds
          are issued by Apple under the App Store refund policy.
        </LI>
        <LI>
          <strong>Android app — Google Play:</strong> the purchase is handled by Google.
          Refunds are issued by Google under the Google Play refund policy.
        </LI>
        <LI>
          <strong>Android APK — Paddle (web checkout):</strong> the purchase is handled by{' '}
          <strong>Paddle.com</strong>, our merchant of record. Refunds for these
          subscriptions are handled by Paddle as described in section 3 below.
        </LI>
      </UL>

      <H2 id="apple">2. App Store and Google Play subscriptions</H2>
      <H3>2.1 App Store (iOS)</H3>
      <P>
        We cannot issue refunds for App Store purchases — only Apple can. To request one,
        use{' '}
        <Ext href="https://reportaproblem.apple.com">reportaproblem.apple.com</Ext> or
        follow Apple's instructions at{' '}
        <Ext href="https://support.apple.com/en-us/118223">
          support.apple.com/en-us/118223
        </Ext>
        .
      </P>
      <H3>2.2 Google Play (Android)</H3>
      <P>
        We cannot issue refunds for Google Play purchases — only Google can. Request one
        through Google Play (Play Store → Menu → Subscriptions → Help) or{' '}
        <Ext href="https://support.google.com/googleplay/answer/2479637">
          Google Play Help
        </Ext>
        .
      </P>

      <H2 id="paddle">3. Android APK subscriptions (Paddle web checkout)</H2>
      <P>
        When you subscribe from the Android APK distributed on prosandcons.ai, your
        payment is processed by <strong>Paddle.com Market Ltd</strong> as merchant of
        record. Paddle handles the billing, the invoice and the refund.
      </P>
      <UL>
        <LI>
          <strong>Cancel any time.</strong> You can cancel from the Paddle customer portal
          (Settings → Manage subscription in the App). Cancelling stops future renewals;
          you keep Pro access until the end of the period you have already paid for.
        </LI>
        <LI>
          <strong>14-day refund for a first purchase.</strong> If you are a new subscriber
          and you have not used the subscription materially, you may request a full refund
          within 14 days of your first payment.
        </LI>
        <LI>
          <strong>Statutory rights.</strong> Nothing in this policy limits any statutory
          right you have under the consumer law of the country where you live (for
          example the EU right of withdrawal for digital services).
        </LI>
        <LI>
          <strong>How to request.</strong> Email{' '}
          <Email address="guqianfeng@gmail.com" /> or contact Paddle support at{' '}
          <Ext href="https://paddle.net">paddle.net</Ext>, quoting the email address used
          at checkout. We aim to reply within 2 business days.
        </LI>
        <LI>
          <strong>Approved refunds</strong> are returned to the original payment method;
          timing depends on your bank or payment provider (usually 5–10 business days).
        </LI>
      </UL>

      <H2 id="renewals">4. Renewals</H2>
      <P>
        Subscriptions renew automatically unless cancelled before the renewal date. We do
        not usually refund charges for a period that has already started, except where
        required by law or where the charge was made in error. If you did not intend to
        renew, contact us as soon as possible and we will review your request.
      </P>

      <H2 id="chargebacks">5. Chargebacks</H2>
      <P>
        Please contact us before starting a chargeback or a dispute with your bank — we
        can usually resolve the issue faster. If a payment is reversed or refunded, we may
        suspend or end the subscription.
      </P>

      <H2 id="contact">6. Contact</H2>
      <P>
        Questions about this Refund Policy? Email <Email address="guqianfeng@gmail.com" />.
      </P>
    </LegalShell>
  );
};

export default RefundPolicy;
