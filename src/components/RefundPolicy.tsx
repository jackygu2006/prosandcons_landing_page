import React from 'react';
import { A, Callout, Email, Ext, H2, H3, LegalShell, LI, P, UL } from './legal/Legal';

const RefundPolicy: React.FC = () => {
  return (
    <LegalShell
      title="Refund Policy"
      effective="December 19, 2026"
      updated="December 21, 2026"
      intro={
        <Callout>
          <p>
            <strong>Short version:</strong> Pros And Cons Pro is sold through Apple for the
            App Store, Google for Google Play, and redeem codes for Android APK / web
            access. Where you bought it decides who issues the refund: Apple for the App
            Store, Google for Google Play, and the seller of the redeem code for
            redeem-code access.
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
          <strong>Android APK / web — redeem code:</strong> access is provided by a redeem
          code. Redeem codes are single-use and do not renew automatically. Refund
          requests are handled as described in section 3 below.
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

      <H2 id="redeem">3. Android APK / web access (redeem codes)</H2>
      <P>
        Redeem codes are single-use digital codes. They do not renew automatically. If you
        purchased a redeem code and it does not work, contact us at{' '}
        <Email address="guqianfeng@gmail.com" /> with the code and proof of purchase.
      </P>
      <UL>
        <LI>
          <strong>No auto-renewal.</strong> Redeem codes do not renew automatically. When
          the code's period ends, Pro access ends unless you redeem another code.
        </LI>
        <LI>
          <strong>Unused codes.</strong> Refund requests for unused codes are reviewed case
          by case by the seller of the code. Used codes are generally non-refundable except
          where required by law.
        </LI>
        <LI>
          <strong>Statutory rights.</strong> Nothing in this policy limits any statutory
          right you have under the consumer law of the country where you live (for
          example the EU right of withdrawal for digital services).
        </LI>
        <LI>
          <strong>How to request.</strong> Email <Email address="guqianfeng@gmail.com" />.
          We aim to reply within 2 business days.
        </LI>
      </UL>

      <H2 id="renewals">4. Renewals</H2>
      <P>
        App Store and Google Play subscriptions renew automatically unless cancelled before
        the renewal date. Redeem codes do not renew automatically. We do not usually refund
        charges for a period that has already started, except where required by law or
        where the charge was made in error.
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
