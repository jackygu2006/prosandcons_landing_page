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
  Table,
  TD,
  TH,
  UL,
} from './legal/Legal';

const CONTACT = 'guqianfeng@gmail.com';

const PrivacyPolicy: React.FC = () => {
  return (
    <LegalShell
      title="Privacy Policy"
      effective="December 18, 2026"
      updated="December 18, 2026"
      intro={
        <Callout>
          <p>
            <strong>Short version:</strong> we collect only what the App needs to sign
            you in, save your debates, run your subscription and count your daily AI
            replies. We do not sell your data, we do not run ads or tracking, and you
            can delete your account and its data from inside the App. This policy
            applies to our iOS app (App Store), our Android app (Google Play) and our
            website prosandcons.ai.
          </p>
        </Callout>
      }
    >
      <P>
        This Privacy Policy explains what personal information Pros And Cons (the
        “App”, also published as “AI斗嘴” / “AI鬥嘴” / “AI 말다툼”) collects, how we use
        it, who we share it with, how long we keep it and the choices you have. It
        applies to the App for iOS and Android and to prosandcons.ai (together, the
        “Service”).
      </P>

      <H2 id="who-we-are">1. Who we are</H2>
      <P>
        The Service is operated by QianfengGu, an individual developer (“we”, “us”,
        “our”). For the purposes of the EU/UK GDPR and the California Consumer Privacy
        Act, as amended by the CPRA, we are the controller of the personal information
        described in this policy.
      </P>
      <P>
        Contact for any privacy question or request: <Email address={CONTACT} />.
      </P>

      <H2 id="information-we-collect">2. Information we collect</H2>

      <H3>2.1 Account and sign-in information</H3>
      <UL>
        <LI>
          <strong>Sign in with Apple (iOS).</strong> Apple gives us a stable user
          identifier for the App. The first time you sign in, Apple may also share your
          name and email address if you choose to share them. Apple may give us a
          private relay email address instead of your real one.
        </LI>
        <LI>
          <strong>Google Sign-In (Android).</strong> When you sign in with Google,
          Google provides your Google account identifier, email address, display name
          and profile photo URL. We store those values to create and identify your
          account.
        </LI>
        <LI>
          <strong>Email sign-in (one-time code / link).</strong> If you sign in with an
          email address, we store that address. To sign you in we send a one-time
          6-digit code and/or a one-time sign-in link by email. We store only a keyed
          hash of the code and link (not the code or link itself), its expiry time,
          whether it was used, the number of failed attempts, and the IP address that
          requested it (to limit abuse and email sending).
        </LI>
        <LI>
          <strong>Profile.</strong> The display name you provide, if any, and an
          internal account ID.
        </LI>
      </UL>

      <H3>2.2 Content you create</H3>
      <UL>
        <LI>
          <strong>Saved debates.</strong> If you save a debate to History, we store the
          topic, the role/persona settings for each side, the messages and the AI
          replies in that debate. Saved debates stay on our servers until you delete the
          debate or your account.
        </LI>
        <LI>
          <strong>Screenshots you choose for topic extraction.</strong> If you pick a
          screenshot from your photo library, the image is uploaded to our API and
          forwarded to a third-party vision model to read the visible text and suggest
          debatable topics. We do not store the image or keep a copy after the request
          completes.
        </LI>
        <LI>
          <strong>Share links and votes.</strong> If you create a share link for a
          debate, the debate content you choose to share (topic, messages and AI
          replies, and any “I changed my mind” card) becomes publicly readable through a
          unique link, without signing in. Anyone with the link can also vote which
          side they are on; we store the vote and the IP address of the voter only to
          keep votes idempotent (one vote per IP per link) and to show vote counts.
          Deleting the shared debate revokes the link.
        </LI>
        <LI>
          <strong>Content reports.</strong> If you report an AI reply, we store the
          reported text, the reason you chose, the topic, the model name and the time of
          the report so we can review it and enforce our rules.
        </LI>
      </UL>

      <H3>2.3 Subscription and usage information</H3>
      <UL>
        <LI>
          <strong>Subscription status.</strong> Whether you have an active
          subscription, the product, its expiry date, and transaction identifiers
          needed to manage and restore purchases. Payments are processed by Apple (iOS,
          App Store) or Google (Android, Google Play); we never receive your card or
          bank details. We use RevenueCat to manage subscriptions and entitlement
          status on both platforms.
        </LI>
        <LI>
          <strong>Daily AI reply count.</strong> A per-account count of AI replies per
          UTC day, used to enforce the free-trial and subscription limits.
        </LI>
        <LI>
          <strong>Aggregate usage statistics.</strong> We keep aggregate counts of AI
          requests per model per day (number of calls and output size) to monitor
          capacity and cost. These statistics do not identify you.
        </LI>
      </UL>

      <H3>2.4 Technical information</H3>
      <UL>
        <LI>
          <strong>Server logs.</strong> IP address and basic request metadata (time,
          endpoint, status code) for security, abuse prevention and troubleshooting.
        </LI>
        <LI>
          <strong>No tracking.</strong> The App contains no advertising SDK, no
          analytics SDK and no cross-app or cross-site tracking. We do not use the
          advertising identifier (IDFA on iOS or the advertising ID on Android) and we
          do not ask for App Tracking Transparency permission.
        </LI>
      </UL>

      <H2 id="how-we-use">3. How we use information</H2>
      <UL>
        <LI>Provide the Service: generate debate replies, save and show your History, create share pages.</LI>
        <LI>Sign you in and keep you signed in.</LI>
        <LI>Apply the free trial, daily AI reply limits and subscription entitlements.</LI>
        <LI>Send transactional emails (sign-in codes and links). We do not send marketing email.</LI>
        <LI>Prevent abuse, fraud and unauthorized access; keep the Service secure.</LI>
        <LI>Respond to support requests and privacy requests.</LI>
        <LI>Comply with legal obligations and enforce our Terms of Service.</LI>
      </UL>
      <P>
        We do <strong>not</strong> sell your personal information, and we do not share
        it for cross-context behavioral advertising.
      </P>
      <P>
        <strong>Legal bases (EEA and UK).</strong> We process personal information to
        perform our contract with you (providing the Service and subscriptions), on our
        legitimate interests (keeping the Service secure, preventing abuse, maintaining
        and improving the Service), to comply with legal obligations, and with your
        consent where the law requires it. You can object to processing based on
        legitimate interests at any time by contacting us.
      </P>

      <H2 id="ai-processing">4. AI processing</H2>
      <P>
        When you start or continue a debate, the topic, the persona settings, the
        previous messages in that debate and any text you type are sent to our API and
        forwarded to a third-party AI model provider (an OpenAI-compatible API) to
        generate the next reply.
      </P>
      <P>
        We do not include your name, email address, Apple user identifier or Google
        account identifier in those AI requests. The AI provider processes the content
        to generate the response and may keep it under its own terms and privacy
        policy. We do not use your content to train AI models.
      </P>
      <P>
        AI output can be inaccurate, incomplete, biased or offensive. It is presented
        as debate, not as fact or professional advice. See the Terms of Service.
      </P>
      <P>
        If you turn on “Latest info”, we send web-search queries derived from your topic
        to a third-party search provider (Tavily) to retrieve recent sources. The topic
        and those queries are shared with the search provider, and the sources are
        shown in the App and cited in AI replies.
      </P>
      <P>
        If you use screenshot extraction, the selected image is sent to our API and
        then to a third-party vision model only to read its text and propose topics.
      </P>

      <H2 id="sharing">5. When we share information</H2>
      <Table>
        <thead>
          <tr>
            <TH>Recipient</TH>
            <TH>Why</TH>
            <TH>What is shared</TH>
          </tr>
        </thead>
        <tbody>
          <tr>
            <TD>Apple</TD>
            <TD>Sign in with Apple; App Store purchases and subscription management</TD>
            <TD>Sign-in identifiers; purchase and entitlement data</TD>
          </tr>
          <tr>
            <TD>Google</TD>
            <TD>Google Sign-In; Google Play purchases and subscription management</TD>
            <TD>Google account identifier, email, name, profile photo URL; purchase and entitlement data</TD>
          </tr>
          <tr>
            <TD>RevenueCat</TD>
            <TD>Subscription management and entitlement sync on iOS and Android</TD>
            <TD>App user ID; product, purchase and entitlement data; device identifier</TD>
          </tr>
          <tr>
            <TD>Resend</TD>
            <TD>Delivering sign-in emails</TD>
            <TD>Your email address and the email content (code / link)</TD>
          </tr>
          <tr>
            <TD>AI model provider</TD>
            <TD>Generating debate replies</TD>
            <TD>Topic, persona settings, debate messages and text you type</TD>
          </tr>
          <tr>
            <TD>Search provider (Tavily)</TD>
            <TD>Retrieving recent sources when “Latest info” is on</TD>
            <TD>The topic and topic-derived search queries</TD>
          </tr>
          <tr>
            <TD>Hosting and infrastructure providers</TD>
            <TD>Running the Service's servers and database</TD>
            <TD>Data described in section 2, stored on our behalf</TD>
          </tr>
        </tbody>
      </Table>
      <P>
        We may also disclose information if required by law, to protect our rights or
        the safety of others, or in connection with a merger or sale of the Service (in
        which case we will tell you before your information becomes subject to a
        different privacy policy).
      </P>

      <H2 id="retention">6. How long we keep information</H2>
      <Table>
        <thead>
          <tr>
            <TH>Data</TH>
            <TH>Retention</TH>
          </tr>
        </thead>
        <tbody>
          <tr>
            <TD>Account information</TD>
            <TD>While your account is active; deleted when you delete your account</TD>
          </tr>
          <tr>
            <TD>Saved debates</TD>
            <TD>Until you delete the debate or your account</TD>
          </tr>
          <tr>
            <TD>Share links and votes</TD>
            <TD>Until you delete the shared debate (or your account); the link is revoked when the debate is deleted</TD>
          </tr>
          <tr>
            <TD>Daily AI reply counts</TD>
            <TD>While your account is active; deleted with the account</TD>
          </tr>
          <tr>
            <TD>Subscription / transaction records</TD>
            <TD>While your account is active; deleted with the account</TD>
          </tr>
          <tr>
            <TD>Sign-in codes and links</TD>
            <TD>Valid for 15 minutes; records deleted within 30 days of expiry</TD>
          </tr>
          <tr>
            <TD>Server logs</TD>
            <TD>Up to 30 days for security and troubleshooting</TD>
          </tr>
          <tr>
            <TD>Screenshots</TD>
            <TD>Not stored; processed in memory for the extraction request</TD>
          </tr>
          <tr>
            <TD>Content reports</TD>
            <TD>Kept until the report is reviewed and resolved</TD>
          </tr>
        </tbody>
      </Table>
      <P>
        When you delete your account, we delete your account record, saved debates,
        daily usage records, subscription records and sign-in records from our systems.
        Apple, Google and RevenueCat keep their own records under their own policies.
        If we maintain backups, deleted data is removed from them within 30 days.
      </P>
      <P>
        <strong>How to delete your account:</strong> in the App, open
        <em> Settings → Delete account</em>. You can also email <Email address={CONTACT} />{' '}
        from the email address on your account. You can delete individual saved debates
        in the History screen.
      </P>

      <H2 id="security">7. Security</H2>
      <P>
        We use HTTPS/TLS for data in transit, store one-time sign-in codes and links
        only as keyed hashes, and restrict access to our servers. We do not store
        payment card data. No method of transmission or storage is completely secure,
        so we cannot guarantee absolute security.
      </P>

      <H2 id="rights">8. Your rights</H2>
      <P>Depending on where you live, you may have the right to:</P>
      <UL>
        <LI>access the personal information we hold about you;</LI>
        <LI>correct inaccurate information;</LI>
        <LI>delete your information (you can do this in the App);</LI>
        <LI>receive a copy of your information in a portable format;</LI>
        <LI>restrict or object to certain processing;</LI>
        <LI>withdraw consent where processing is based on consent;</LI>
        <LI>complain to your local data protection authority.</LI>
      </UL>
      <P>
        <strong>California residents (CCPA/CPRA):</strong> you have the right to know,
        delete, correct and obtain a copy of your personal information, and to opt out
        of the sale or sharing of personal information. We do not sell your personal
        information and do not share it for cross-context behavioral advertising. We
        will not discriminate against you for exercising your rights.
      </P>
      <P>
        To exercise any right, email <Email address={CONTACT} />. We may ask you to
        contact us from the email address on your account so we can verify the request.
        We respond within the time required by applicable law (generally 30 days, or 45
        days for California requests).
      </P>

      <H2 id="children">9. Children</H2>
      <P>
        The Service is not directed to children under 13 (or under 16 in the EEA and the
        UK), and we do not knowingly collect personal information from them. If you
        believe a child has provided us with personal information, contact us and we
        will delete it.
      </P>

      <H2 id="transfers">10. International transfers</H2>
      <P>
        Our providers may process information in the United States and other countries.
        Where required by law, we use appropriate safeguards for those transfers (such
        as standard contractual clauses).
      </P>

      <H2 id="third-parties">11. Third-party services and Google API Services</H2>
      <P>
        We rely on the third-party services listed in section 5. Their own privacy
        policies apply to what they process:
      </P>
      <UL>
        <LI>
          Apple: <Ext href="https://www.apple.com/legal/privacy/">https://www.apple.com/legal/privacy/</Ext>
        </LI>
        <LI>
          Google: <Ext href="https://policies.google.com/privacy">https://policies.google.com/privacy</Ext>
        </LI>
        <LI>
          RevenueCat: <Ext href="https://www.revenuecat.com/privacy">https://www.revenuecat.com/privacy</Ext>
        </LI>
        <LI>
          Resend: <Ext href="https://resend.com/legal/privacy-policy">https://resend.com/legal/privacy-policy</Ext>
        </LI>
        <LI>
          Tavily: <Ext href="https://tavily.com/privacy-policy">https://tavily.com/privacy-policy</Ext>
        </LI>
      </UL>
      <P>
        <strong>Google API Services.</strong> Our use and transfer of information
        received from Google APIs will adhere to the{' '}
        <Ext href="https://developers.google.com/terms/api-services-user-data-policy">
          Google API Services User Data Policy
        </Ext>
        , including the Limited Use requirements. We use your Google Sign-In
        information only to authenticate you and to create and manage your account. We
        do not use it for advertising, do not sell it, and do not transfer it to third
        parties except as necessary to provide the Service (for example, to our
        subscription-management provider) or as required by law.
      </P>

      <H2 id="apple-privacy">12. App Store privacy summary (Apple)</H2>
      <P>
        This is the summary we use for Apple's App Privacy details. It describes the
        data linked to your identity that the App collects.
      </P>
      <Table>
        <thead>
          <tr>
            <TH>Apple category</TH>
            <TH>Data</TH>
            <TH>Purpose</TH>
            <TH>Tracking</TH>
          </tr>
        </thead>
        <tbody>
          <tr>
            <TD>Contact Info</TD>
            <TD>Email address (email sign-in, or Apple relay email)</TD>
            <TD>App Functionality</TD>
            <TD>No</TD>
          </tr>
          <tr>
            <TD>Contact Info</TD>
            <TD>Name (only if you choose to share it with Sign in with Apple)</TD>
            <TD>App Functionality</TD>
            <TD>No</TD>
          </tr>
          <tr>
            <TD>Identifiers</TD>
            <TD>User ID (account ID, Apple user identifier)</TD>
            <TD>App Functionality</TD>
            <TD>No</TD>
          </tr>
          <tr>
            <TD>Identifiers</TD>
            <TD>Device identifier (used by RevenueCat to manage subscriptions)</TD>
            <TD>App Functionality</TD>
            <TD>No</TD>
          </tr>
          <tr>
            <TD>Purchases</TD>
            <TD>Purchase / subscription status</TD>
            <TD>App Functionality</TD>
            <TD>No</TD>
          </tr>
          <tr>
            <TD>Usage Data</TD>
            <TD>Product interaction (daily AI reply count)</TD>
            <TD>App Functionality</TD>
            <TD>No</TD>
          </tr>
          <tr>
            <TD>User Content</TD>
            <TD>Other user content (saved debates)</TD>
            <TD>App Functionality</TD>
            <TD>No</TD>
          </tr>
          <tr>
            <TD>User Content</TD>
            <TD>Photos or Videos (a screenshot you choose for topic extraction)</TD>
            <TD>App Functionality</TD>
            <TD>No</TD>
          </tr>
        </tbody>
      </Table>
      <P>
        We do not collect location, contacts, browsing history, health or financial
        information (Apple handles payments), and we do not use any data for tracking.
      </P>

      <H2 id="play-data-safety">13. Google Play Data safety summary</H2>
      <P>
        This is the summary we use for the Google Play Data safety section. “Collected”
        means the data leaves your device and reaches us or our service providers.
      </P>
      <Table>
        <thead>
          <tr>
            <TH>Data type</TH>
            <TH>Collected</TH>
            <TH>Shared</TH>
            <TH>Purpose</TH>
          </tr>
        </thead>
        <tbody>
          <tr>
            <TD>Personal info · Email address</TD>
            <TD>Yes</TD>
            <TD>Yes (service providers)</TD>
            <TD>App functionality, Account management</TD>
          </tr>
          <tr>
            <TD>Personal info · Name</TD>
            <TD>Yes (only if provided by Apple/Google sign-in)</TD>
            <TD>Yes (service providers)</TD>
            <TD>App functionality, Account management</TD>
          </tr>
          <tr>
            <TD>Personal info · User IDs</TD>
            <TD>Yes</TD>
            <TD>Yes (service providers)</TD>
            <TD>App functionality, Account management</TD>
          </tr>
          <tr>
            <TD>Financial info · Purchase history</TD>
            <TD>Yes (subscription status)</TD>
            <TD>Yes (RevenueCat)</TD>
            <TD>App functionality</TD>
          </tr>
          <tr>
            <TD>App activity · Other user-generated content</TD>
            <TD>Yes (saved debates)</TD>
            <TD>No</TD>
            <TD>App functionality</TD>
          </tr>
          <tr>
            <TD>App activity · App interactions</TD>
            <TD>Yes (daily AI reply count)</TD>
            <TD>No</TD>
            <TD>App functionality</TD>
          </tr>
          <tr>
            <TD>Photos and videos · Photos</TD>
            <TD>Yes (only a screenshot you choose; not stored)</TD>
            <TD>Yes (vision model)</TD>
            <TD>App functionality</TD>
          </tr>
        </tbody>
      </Table>
      <UL>
        <LI>
          <strong>Encryption in transit:</strong> yes — all traffic uses HTTPS/TLS.
        </LI>
        <LI>
          <strong>Data deletion:</strong> you can delete your account and its data in
          the App (<em>Settings → Delete account</em>) or by emailing{' '}
          <Email address={CONTACT} />. You can delete individual saved debates in the
          History screen.
        </LI>
        <LI>
          <strong>Independent security review:</strong> not applicable — the Service has
          not undergone an independent security review.
        </LI>
        <LI>
          <strong>Data sharing:</strong> we do not sell personal information and do not
          share it for advertising or tracking.
        </LI>
      </UL>

      <H2 id="changes">14. Changes to this policy</H2>
      <P>
        We may update this policy from time to time. If we make a material change, we
        will notify you in the App or by email before it takes effect. The effective
        date at the top of this page always shows the current version. Continued use of
        the Service after a change means you accept the updated policy.
      </P>

      <H2 id="contact">15. Contact</H2>
      <P>
        QianfengGu
        <br />
        Email: <Email address={CONTACT} />
        <br />
        See also: <A to="/terms">Terms of Service</A> ·{' '}
        <Ext href="https://jackygu2006.github.io/prosandcons-legal/support.html">Support</Ext> ·{' '}
        <Ext href="https://jackygu2006.github.io/prosandcons-legal/eula.html">EULA</Ext>
      </P>
    </LegalShell>
  );
};

export default PrivacyPolicy;
