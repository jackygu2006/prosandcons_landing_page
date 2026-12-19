import React from 'react';
import {
  A,
  Callout,
  Email,
  Ext,
  H2,
  H3,
  LegalShell,
  LI,
  P,
  UL,
} from './legal/Legal';

const CONTACT = 'guqianfeng@gmail.com';

const TermsOfService: React.FC = () => {
  return (
    <LegalShell
      title="Terms of Service"
      effective="December 18, 2026"
      updated="December 18, 2026"
      intro={
        <Callout>
          <p>
            <strong>Short version:</strong> the App is an AI debate tool, not a source of
            professional advice. The free trial lasts 3 days with 30 AI replies per day.
            After that a subscription is required and allows 500 AI replies per day.
            Subscriptions renew automatically and can be cancelled in your App Store or
            Google Play settings. Payments and refunds are handled by Apple or Google, or by Paddle for subscriptions bought on the web from the Android APK.
          </p>
        </Callout>
      }
    >
      <H2 id="acceptance">1. Acceptance of these Terms</H2>
      <P>
        These Terms of Service (“Terms”) are an agreement between you and QianfengGu
        (“we”, “us”, “our”) governing your use of the Pros And Cons app for iPhone, iPad
        and Android and its related services (the “App”). By downloading, installing or
        using the App, you agree to these Terms and to our{' '}
        <A to="/privacy">Privacy Policy</A>. If you do not agree, do not use the App.
      </P>

      <H2 id="eligibility">2. Eligibility</H2>
      <P>
        You must be at least 13 years old (or at least 16 if you live in the EEA or the
        UK) to use the App. If you are under the age of majority where you live, you may
        use the App only with the permission of a parent or legal guardian. You may not
        use the App if you are barred from doing so under applicable law.
      </P>

      <H2 id="license">3. License and store terms</H2>
      <P>
        The App is licensed, not sold, to you. Your license is subject to the usage
        rules of the store you downloaded it from and to any standard end user license
        agreement that store applies:
      </P>
      <UL>
        <LI>
          <strong>iOS (App Store):</strong> Apple's Usage Rules in the App Store Terms of
          Service and Apple's Standard End User License Agreement, available at{' '}
          <Ext href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
            https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
          </Ext>
          . Our <Ext href="https://jackygu2006.github.io/prosandcons-legal/eula.html">EULA page</Ext>{' '}
          supplements it. If there is a conflict between these Terms and Apple's
          Standard EULA, Apple's Standard EULA controls with respect to your license to
          the App.
        </LI>
        <LI>
          <strong>Android (Google Play):</strong> the Google Play Terms of Service and
          the Google Play Developer Distribution Agreement apply to your download and
          use of the App.
        </LI>
      </UL>
      <P>You may not, and may not permit anyone to:</P>
      <UL>
        <LI>copy, modify, translate or create derivative works of the App, except as permitted by law;</LI>
        <LI>reverse engineer, decompile or disassemble the App, except as permitted by law;</LI>
        <LI>rent, lease, lend, sell, redistribute or sublicense the App;</LI>
        <LI>remove or alter any proprietary notices;</LI>
        <LI>use the App to build a competing product or to scrape or bulk-extract its output; or</LI>
        <LI>use automated means (bots, scripts) to access the App or its API without our written permission.</LI>
      </UL>

      <H2 id="account">4. Your account</H2>
      <P>
        You can sign in with Apple (iOS), with Google (Android), or with an email
        address using a one-time code or link. You are responsible for keeping access to
        your Apple ID, Google account and email account secure. You agree to give us
        accurate information and to tell us if you believe someone else has accessed
        your account. We may suspend or close an account that violates these Terms.
      </P>
      <P>
        You can delete your account at any time in <em>Settings → Delete account</em>.
        Deleting your account deletes your saved debates and usage records on our
        servers, as described in the <A to="/privacy">Privacy Policy</A>. Any active
        subscription must be cancelled separately in your App Store or Google Play
        settings.
      </P>

      <H2 id="subscriptions">5. Free trial, daily limits and subscriptions</H2>

      <H3>5.1 Free trial</H3>
      <P>
        New accounts receive a 3-day free trial granted by our server. During the trial
        you can create unlimited debate topics and receive up to 30 AI replies per day.
        When the trial ends, you need an active subscription to keep using the App. The
        free trial is not an auto-renewing introductory offer and does not convert into
        a paid subscription by itself.
      </P>

      <H3>5.2 Daily limits</H3>
      <P>
        A subscription allows up to 500 AI replies per day. One AI reply is one generated
        message from either side of the debate; an AI-versus-AI exchange counts one
        reply for each generated message. Counts reset at 00:00 UTC each day. We may
        adjust these limits; if we reduce them materially we will tell you in the App
        before the change takes effect.
      </P>

      <H3>5.3 Auto-renewable subscriptions (iOS / App Store)</H3>
      <UL>
        <LI>
          <strong>Plans.</strong> Monthly (US$6.99/month) and yearly (US$69.99/year; a
          first-year introductory price of US$49.99 may be available). The price shown
          in the App at the time of purchase is the price that applies and may vary by
          App Store storefront and local currency.
        </LI>
        <LI>
          <strong>Payment.</strong> Payment is charged to your Apple ID account at
          confirmation of purchase.
        </LI>
        <LI>
          <strong>Renewal.</strong> The subscription renews automatically unless you
          turn off auto-renewal at least 24 hours before the end of the current period.
          Your account is charged for renewal within 24 hours before the end of the
          current period.
        </LI>
        <LI>
          <strong>Managing and cancelling.</strong> You can manage or cancel in your
          App Store account settings after purchase (Settings → Apple ID →
          Subscriptions). Cancelling stops future charges; you keep access until the end
          of the period you have already paid for.
        </LI>
        <LI>
          <strong>Refunds.</strong> Payments and refunds are handled by Apple. We cannot
          issue refunds. Request one at{' '}
          <Ext href="https://reportaproblem.apple.com">reportaproblem.apple.com</Ext>.
        </LI>
        <LI>
          <strong>Restore.</strong> You can restore an existing subscription with
          “Restore purchases” in the App.
        </LI>
      </UL>

      <H3>5.4 Subscriptions (Android / Google Play)</H3>
      <UL>
        <LI>
          <strong>Plans and price.</strong> The same monthly and yearly plans are
          offered on Google Play. The price shown on the Google Play purchase screen at
          the time of purchase is the price that applies and may vary by country and
          local currency.
        </LI>
        <LI>
          <strong>Payment.</strong> Payment is charged to your Google Play account at
          confirmation of purchase and is processed by Google. We do not receive your
          payment card details.
        </LI>
        <LI>
          <strong>Renewal.</strong> The subscription renews automatically unless you
          cancel at least 24 hours before the end of the current period, and your Google
          Play account is charged for renewal within 24 hours before the end of the
          current period.
        </LI>
        <LI>
          <strong>Managing and cancelling.</strong> You can manage or cancel in Google
          Play (Play Store → Menu → Subscriptions, or{' '}
          <Ext href="https://play.google.com/store/account/subscriptions">
            play.google.com/store/account/subscriptions
          </Ext>
          ). Cancelling stops future charges; you keep access until the end of the
          period you have already paid for.
        </LI>
        <LI>
          <strong>Refunds.</strong> Payments and refunds are handled by Google under the
          Google Play refund policy. We cannot issue refunds. Request one through Google
          Play (Play Store → Menu → Subscriptions → Help) or{' '}
          <Ext href="https://support.google.com/googleplay/answer/2479637">
            Google Play Help
          </Ext>
          .
        </LI>
        <LI>
          <strong>Restore.</strong> You can restore an existing subscription with
          “Restore purchases” in the App.
        </LI>
      </UL>

      <H3>5.5 Subscriptions (Android APK / Paddle web checkout)</H3>
      <UL>
        <LI>
          <strong>Where this applies.</strong> The Android APK distributed directly from
          prosandcons.ai is not sold through Google Play. For those subscriptions the
          payment is processed by <strong>Paddle.com</strong> as our merchant of record.
        </LI>
        <LI>
          <strong>Plans and price.</strong> Monthly and yearly plans are offered at the
          prices shown on the Paddle checkout page at the time of purchase (US$6.99 per
          month; US$69.99 per year, with a first-year price of US$49.99 for new
          subscribers). Prices are in USD.
        </LI>
        <LI>
          <strong>Payment.</strong> Payment is charged to the payment method you provide
          at Paddle checkout. We do not receive or store your full payment card details.
        </LI>
        <LI>
          <strong>Renewal.</strong> The subscription renews automatically unless you
          cancel at least 24 hours before the end of the current period.
        </LI>
        <LI>
          <strong>Managing and cancelling.</strong> You can manage or cancel in the
          Paddle customer portal (Settings → Manage subscription in the App). Cancelling
          stops future charges; you keep access until the end of the period you have
          already paid for.
        </LI>
        <LI>
          <strong>Refunds.</strong> Refunds are handled by Paddle under our{' '}
          <A to="/refund">Refund Policy</A>. You can also contact us at{' '}
          <Email address="guqianfeng@gmail.com" />.
        </LI>
      </UL>

      <H3>5.6 Price changes</H3>
      <P>
        We may change subscription prices from time to time. Where required, the store
        will ask you to confirm a new price before it applies to you. If you do not
        agree to a price change, you can cancel your subscription before it renews.
      </P>

      <H2 id="ai-content">6. AI-generated content</H2>
      <P>
        The App generates text with artificial intelligence. AI output can be
        inaccurate, incomplete, outdated, biased or offensive, even when it sounds
        confident. It is presented as a debate exercise and is <strong>not</strong>{' '}
        professional advice — do not rely on it for medical, legal, financial, safety or
        other important decisions. Verify anything important independently.
      </P>
      <P>
        We do not guarantee that any output is original or that it does not resemble
        other content. You are responsible for how you use the output. We may filter,
        limit or remove content and may rate-limit or suspend accounts that abuse the
        service.
      </P>

      <H2 id="your-content">7. Your content</H2>
      <P>
        You keep ownership of the topics, messages and other content you submit (“Your
        Content”). You give us a worldwide, non-exclusive, royalty-free license to host,
        store, process and display Your Content only as needed to operate the App for
        you (for example, to generate replies and to show your saved History). You
        represent that you have the rights needed to submit Your Content.
      </P>
      <P>
        If you send us feedback or suggestions, we may use them without obligation to
        you.
      </P>

      <H2 id="acceptable-use">8. Acceptable use</H2>
      <P>You agree not to use the App to:</P>
      <UL>
        <LI>break any law or infringe the rights of others;</LI>
        <LI>harass, threaten, defame or discriminate against anyone;</LI>
        <LI>create or spread malware, spam or fraudulent content;</LI>
        <LI>generate content that sexualizes minors or that promotes violence or self-harm;</LI>
        <LI>circumvent the trial, daily limits, paywall or other technical measures;</LI>
        <LI>interfere with, overload or probe our systems without permission; or</LI>
        <LI>resell or redistribute access to the App or its output as a service.</LI>
      </UL>
      <P>
        We may suspend or terminate access if we reasonably believe you have violated
        these Terms or that your use creates risk for other users or for us.
      </P>

      <H2 id="third-parties">9. Third-party services</H2>
      <P>
        The App relies on services from Apple (Sign in with Apple, App Store purchases),
        Google (Google Sign-In, Google Play purchases), RevenueCat (subscription
        management), Resend (email delivery), a search provider (Tavily) and a
        third-party AI model provider (generating replies). Your use of those services
        may be subject to their own terms and privacy policies. We are not responsible
        for third-party services.
      </P>

      <H2 id="termination">10. Termination</H2>
      <P>
        You may stop using the App at any time and can delete your account in{' '}
        <em>Settings → Delete account</em>. We may suspend or terminate your access if
        you violate these Terms. On termination, your right to use the App ends
        immediately. Sections that by their nature should survive (including sections 6,
        7, 11, 12, 13 and 16) will survive.
      </P>

      <H2 id="disclaimers">11. Disclaimers</H2>
      <P>
        THE APP IS PROVIDED “AS IS” AND “AS AVAILABLE”. TO THE MAXIMUM EXTENT PERMITTED
        BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING
        MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY AND NON-INFRINGEMENT.
        WE DO NOT WARRANT THAT THE APP WILL BE UNINTERRUPTED, ERROR-FREE OR SECURE, OR
        THAT AI OUTPUT WILL BE ACCURATE OR SUITABLE FOR ANY PURPOSE. Some jurisdictions
        do not allow these disclaimers, so some of them may not apply to you.
      </P>

      <H2 id="liability">12. Limitation of liability</H2>
      <P>
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE WILL NOT BE LIABLE FOR ANY INDIRECT,
        INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF
        PROFITS, DATA, GOODWILL OR BUSINESS OPPORTUNITY, ARISING OUT OF OR RELATING TO
        YOUR USE OF THE APP. OUR TOTAL LIABILITY FOR ANY CLAIM RELATING TO THE APP WILL
        NOT EXCEED THE GREATER OF (A) THE AMOUNT YOU PAID FOR THE APP OR ITS
        SUBSCRIPTION IN THE 12 MONTHS BEFORE THE CLAIM OR (B) US$50. Nothing in these
        Terms limits liability that cannot be limited under applicable law, and nothing
        affects your statutory rights as a consumer.
      </P>

      <H2 id="indemnity">13. Indemnity</H2>
      <P>
        To the extent permitted by law, you agree to indemnify and hold us harmless from
        claims, damages and reasonable costs (including legal fees) arising from your
        violation of these Terms, your misuse of the App, or Your Content.
      </P>

      <H2 id="apple-terms">14. Apple-specific terms</H2>
      <P>You acknowledge and agree that:</P>
      <UL>
        <LI>
          These Terms are between you and us only, not with Apple. Apple is not
          responsible for the App or its content.
        </LI>
        <LI>Apple has no obligation to provide maintenance or support for the App.</LI>
        <LI>
          In the event of any failure of the App to conform to any applicable warranty,
          you may notify Apple and Apple will refund the purchase price (if any) of the
          App to you. To the maximum extent permitted by applicable law, Apple will have
          no other warranty obligation with respect to the App.
        </LI>
        <LI>
          We, not Apple, are responsible for addressing any claims by you or a third
          party relating to the App or your possession and use of it, including product
          liability claims, claims that the App fails to conform to a legal or
          regulatory requirement, and consumer protection or similar claims.
        </LI>
        <LI>
          In the event of a third-party claim that the App or your use of it infringes
          that party's intellectual property rights, we, not Apple, are responsible for
          the investigation, defense, settlement and discharge of the claim.
        </LI>
        <LI>
          You represent that you are not located in a country subject to a U.S.
          Government embargo or designated by the U.S. Government as a “terrorist
          supporting” country, and that you are not on any U.S. Government list of
          prohibited or restricted parties.
        </LI>
        <LI>
          Apple and its subsidiaries are third-party beneficiaries of these Terms and
          may enforce them against you.
        </LI>
        <LI>
          You must comply with applicable third-party terms when using the App (for
          example, your wireless data service agreement).
        </LI>
      </UL>
      <P>
        Apple's Standard EULA also applies to your license of the App. See our{' '}
        <Ext href="https://jackygu2006.github.io/prosandcons-legal/eula.html">EULA page</Ext>.
      </P>

      <H2 id="google-terms">15. Google Play-specific terms</H2>
      <UL>
        <LI>
          These Terms are between you and us only, not with Google. Google is not
          responsible for the App or its content.
        </LI>
        <LI>
          Your use of the App is also subject to the Google Play Terms of Service. If
          there is a conflict between these Terms and the Google Play Terms of Service
          with respect to your use of Google Play, the Google Play Terms of Service
          control.
        </LI>
        <LI>
          Google Play purchases and subscriptions are processed by Google and are
          subject to Google Play's payment terms and refund policy.
        </LI>
        <LI>
          Google and its subsidiaries are third-party beneficiaries of these Terms with
          respect to your use of the App obtained through Google Play.
        </LI>
      </UL>

      <H2 id="law">16. Governing law and disputes</H2>
      <P>
        These Terms are governed by the laws of the State of California, without regard
        to its conflict-of-law rules, except where the law of your country of residence
        gives you mandatory consumer protections that cannot be waived.
      </P>
      <P>
        Before filing a claim, you agree to contact us at <Email address={CONTACT} /> and
        try to resolve the dispute informally for 30 days. If we cannot resolve it, you
        or we may bring a claim in the state or federal courts located in California, or
        in the courts of your place of residence if the law gives you that right.
        Nothing in these Terms prevents you from bringing a claim in small claims court
        or from contacting a consumer protection authority.
      </P>

      <H2 id="changes">17. Changes to these Terms</H2>
      <P>
        We may update these Terms from time to time. If we make a material change, we
        will notify you in the App or by email before it takes effect. The effective
        date at the top of this page shows the current version. If you continue to use
        the App after a change, you accept the updated Terms.
      </P>

      <H2 id="contact">18. Contact</H2>
      <P>
        QianfengGu
        <br />
        Email: <Email address={CONTACT} />
        <br />
        See also: <A to="/privacy">Privacy Policy</A> ·{' '}
        <Ext href="https://jackygu2006.github.io/prosandcons-legal/support.html">Support</Ext> ·{' '}
        <Ext href="https://jackygu2006.github.io/prosandcons-legal/eula.html">EULA</Ext>
      </P>
    </LegalShell>
  );
};

export default TermsOfService;
