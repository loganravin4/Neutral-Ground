import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Page } from '../components/Layout';
import { SITE } from '../site';

const { hostingProvider: HOSTING_PROVIDER, effectiveDate: EFFECTIVE_DATE } = SITE;

function ContactEmail() {
  // Only dev builds can reach this branch; production builds fail without the variable
  if (!SITE.contactEmail) return <span className="text-muted">[VITE_CONTACT_EMAIL not set]</span>;
  return <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>;
}

function LegalPage({ head, title, children }: { head: string; title: string; children: ReactNode }) {
  return (
    <Page
      head={
        <>
          <span>{head}</span>
          <span>Effective {EFFECTIVE_DATE}</span>
        </>
      }
    >
      <article className="pt-10">
        <h1 className="condensed text-[clamp(2.5rem,7vw,4.5rem)] leading-none font-extrabold">{title}</h1>
        <div className="prose-col mt-8 [&_h2]:mt-12 [&_h2]:mb-3 [&_h2]:font-sans [&_h2]:text-[1.5rem] [&_h2]:font-extrabold [&_h2]:[font-stretch:75%] [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">
          {children}
        </div>
      </article>
    </Page>
  );
}

export function Privacy() {
  return (
    <LegalPage head="Privacy" title="Privacy">
      <p className="text-base text-muted">Draft: have a lawyer review before launch.</p>
      <p>
        Neutral Ground is a read-only site. It has no accounts, forms, cookies, analytics, advertising, or tracking, and
        it doesn't sell or share personal information.
      </p>
      <h2>What is stored</h2>
      <ul>
        <li>
          <strong>Your color theme.</strong> If you pick light or dark mode, that choice is saved in your own browser
          (local storage) so the page remembers it. It never leaves your device. Clear your browser's site data to remove
          it.
        </li>
        <li>
          <strong>Server logs.</strong> Like any website, the host, {HOSTING_PROVIDER}, records technical request data
          (IP address, browser type, time, page requested) to deliver and protect the site. Neutral Ground doesn't use
          these logs to identify or profile visitors. Retention follows the host's policy.
        </li>
      </ul>
      <h2>Third parties</h2>
      <p>
        Fonts and all other files are served from this site. Your browser makes no requests to other companies while
        you read it.
      </p>
      <h2>Your rights</h2>
      <p>
        Depending on where you live (for example under the GDPR or US state privacy laws), you can ask what personal
        data is held about you and ask for it to be deleted. Because the site keeps none beyond the host's logs, most
        requests will be answered by saying so. The legal basis for the server logs is the legitimate interest in
        running a secure website. Email <ContactEmail />; you can also complain to your local data protection authority.
      </p>
      <h2>Children</h2>
      <p>The site is for a general audience and is not directed at children under 13.</p>
      <h2>Changes</h2>
      <p>If this page changes, the effective date above changes with it.</p>
    </LegalPage>
  );
}

export function Accessibility() {
  return (
    <LegalPage head="Accessibility" title="Accessibility">
      <p>
        Neutral Ground aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA, in both light and
        dark mode.
      </p>
      <h2>What has been done</h2>
      <ul>
        <li>Every page is checked with automated accessibility tests (axe) in both color themes.</li>
        <li>Everything works with a keyboard, with visible focus and a skip link to the main content.</li>
        <li>
          Probability bars never rely on color alone: segments keep a fixed order, the result is framed, misses are
          struck through, and each bar has a text description for screen readers.
        </li>
        <li>Text and graphics meet WCAG contrast minimums, and motion is turned off when you ask for reduced motion.</li>
      </ul>
      <h2>Known limitations</h2>
      <ul>
        <li>
          The <Link to="/lab/xg">xG lab</Link> pitch is a two-dimensional picker. It works with the arrow keys and
          announces each value, but the heatmap itself is visual; the numeric readout and preset shots carry the same
          information.
        </li>
        <li>
          The match-at-a-glance grid on the home page is dense on small screens; every mark is also reachable from the
          match list.
        </li>
      </ul>
      <h2>Feedback</h2>
      <p>
        If something is hard to use, email <ContactEmail /> with the page and what happened. This statement was last
        reviewed {EFFECTIVE_DATE}.
      </p>
    </LegalPage>
  );
}
