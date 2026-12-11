import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ExperienceNav from '../experience/ExperienceNav';
import HomeFooter from '../home/HomeFooter';
import useLenis from '../lib/useLenis';

// Privacy and Terms, in the same black as the rest of the site. Plain
// words, one column, numbered parts. The privacy policy describes what
// this website actually does: it has no forms, no accounts and no
// analytics, so it is short. Both are drafts for the group to sign off;
// the legal name, company number and registered office of the company
// behind the site still have to be added to "Who we are".

const WORDS = '#D8D8D8';
const DIM = 'rgba(216,216,216,0.62)';
const TELL = 'rgba(216,216,216,0.8)';
const PAD = 'px-6 md:px-10';
const LABEL = 'text-[0.72rem] md:text-[0.78rem] tracking-[0.08em] uppercase';
const EMAIL = 'hello@theexpertsgroup.co.uk';
const UPDATED = '11 December 2026';

const A = ({ href, to, children }) => {
  const cls = 'underline underline-offset-4 decoration-[#9565FF] hover:text-[#9565FF] transition-colors';
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  const out = href.startsWith('http');
  return <a href={href} className={cls} {...(out ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>;
};
const Mail = () => <A href={`mailto:${EMAIL}`}>{EMAIL}</A>;

function Part({ n, title, children }) {
  return (
    <section className="grid grid-cols-12 gap-x-4 md:gap-x-6 gap-y-5 border-t border-white/[0.14] py-10 md:py-14">
      <h2 className="col-span-12 md:col-span-4 flex gap-4 font-sans font-normal text-[1.15rem] md:text-[1.3rem] leading-[1.25] tracking-[-0.01em]">
        <span className="tabular-nums text-[0.78rem] pt-[0.4em]" style={{ color: DIM }}>{String(n).padStart(2, '0')}</span>
        <span>{title}</span>
      </h2>
      <div className="col-span-12 md:col-span-7 md:col-start-6 space-y-4 text-[1rem] md:text-[1.05rem] leading-[1.65]" style={{ color: TELL }}>
        {children}
      </div>
    </section>
  );
}

const List = ({ items }) => (
  <ul className="space-y-2.5">
    {items.map((t, i) => (
      <li key={i} className="flex gap-3.5">
        <span className="mt-[0.72em] w-1.5 h-1.5 rounded-full shrink-0 bg-[#9565FF]" aria-hidden="true" />
        <span>{t}</span>
      </li>
    ))}
  </ul>
);

function Page({ title, lead, other, children }) {
  useLenis();
  useEffect(() => {
    document.documentElement.classList.add('site-black');
    return () => document.documentElement.classList.remove('site-black');
  }, []);
  return (
    <div className="bg-black text-white min-h-screen overflow-x-clip" style={{ color: WORDS }}>
      <div className="grain" aria-hidden />
      <ExperienceNav />
      <header className={`${PAD} pt-[8.5rem] md:pt-[11rem] pb-12 md:pb-20`}>
        <p className={LABEL} style={{ color: DIM }}>Last updated {UPDATED}</p>
        <h1 className="mt-6 type-tight text-[clamp(2.8rem,13vw,4.2rem)] md:text-[clamp(4rem,8vw,8.5rem)]">{title}</h1>
        <p className="mt-8 md:mt-10 max-w-[34em] text-[1.1rem] md:text-[1.3rem] leading-[1.45]">{lead}</p>
      </header>
      <main className={PAD}>
        {children}
        <div className="border-t border-white/[0.14] py-10 md:py-14 flex flex-wrap items-center gap-x-10 gap-y-4">
          <A to={other.to}>{other.label}</A>
          <A to="/lets-talk">Get in touch</A>
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}

export function Privacy() {
  return (
    <Page
      title="Privacy"
      lead="This website is deliberately simple. It has no sign-up forms, no accounts, and no tracking or advertising cookies. This page explains the little information we do handle, and what happens when you get in touch."
      other={{ to: '/terms', label: 'Read the terms' }}
    >
      <Part n={1} title="Who we are">
        <p>
          This website is run by The Experts Group. When this page says &ldquo;we&rdquo; or &ldquo;us&rdquo;, that is who it means.
          We decide how any personal information described here is used.
        </p>
        <p>Questions about this policy, or about your information: <Mail />.</p>
      </Part>

      <Part n={2} title="What we collect">
        <p>We only receive personal information in these ways:</p>
        <List
          items={[
            <>If you email us. The links on this site open your own email app. We receive your name, your email address and whatever you choose to write, such as your background, the brand you are interested in, or a role you have seen.</>,
            <>If you go on to talk to us about partnership or a role. We keep the details you give us during those conversations.</>,
            <>Technical records. Like almost every website, the servers that deliver this site keep standard logs: your IP address, your browser and device type, the pages requested and the time. These are used to keep the site running and secure.</>,
          ]}
        />
        <p>We do not use analytics, advertising trackers or profiling on this site, and we do not buy information about you from anyone else.</p>
      </Part>

      <Part n={3} title="Cookies and similar">
        <p>This site does not set any cookies of its own. It saves one small note in your browser to remember that you have accepted this policy and the terms, so we do not ask you again.</p>
        <p>A few things on the site are delivered by other companies, who will see your IP address when your browser fetches them:</p>
        <List
          items={[
            <>Fonts, from Google Fonts.</>,
            <>Some photographs, from image hosting services.</>,
            <>The podcast on the About page, from YouTube. The preview picture comes from YouTube, and the player itself only loads if you press play. We use YouTube&rsquo;s privacy-enhanced mode. Once you press play, YouTube may set cookies and collect information under <A href="https://policies.google.com/privacy">Google&rsquo;s privacy policy</A>.</>,
          ]}
        />
        <p>Links to Facebook, Instagram and other websites take you off this site. What happens there is covered by their own policies, not this one.</p>
      </Part>

      <Part n={4} title="Why we use it">
        <List
          items={[
            <>To reply to you and answer your questions.</>,
            <>To consider you for partnership or a role, and to take the steps you ask us to take before any agreement.</>,
            <>To keep the website secure and working.</>,
          ]}
        />
        <p>
          Under UK data protection law, we rely on our legitimate interests in running the group and responding to enquiries,
          and on taking steps at your request before entering into an agreement. We do not use your information for automated decisions.
        </p>
      </Part>

      <Part n={5} title="Who sees it">
        <List
          items={[
            <>The brand within The Experts Group that your enquiry is about, so the right person can reply.</>,
            <>Companies that provide services to us, such as website hosting and email. They may only use the information to provide that service.</>,
            <>Regulators or authorities, where the law requires it.</>,
          ]}
        />
        <p>We do not sell your information, and we do not pass it to anyone for their own marketing.</p>
        <p>Some of our service providers may store information outside the UK. Where they do, we rely on the safeguards UK law requires.</p>
      </Part>

      <Part n={6} title="How long we keep it">
        <p>
          We keep enquiries for as long as it takes to deal with them, and for a reasonable period afterwards in case you come back to us.
          If you become a partner, your information is then kept under your agreement with us. You can ask us to delete your enquiry at any time.
        </p>
      </Part>

      <Part n={7} title="Your rights">
        <p>You can ask us to:</p>
        <List
          items={[
            <>give you a copy of the information we hold about you;</>,
            <>correct anything that is wrong;</>,
            <>delete it, or stop or limit how we use it;</>,
            <>pass it to you or to someone else in a usable format.</>,
          ]}
        />
        <p>To do any of these, email <Mail />. There is no charge.</p>
        <p>
          If you are unhappy with how we have handled your information, please tell us first so we can put it right. You also have the right to complain to the
          Information Commissioner&rsquo;s Office at <A href="https://ico.org.uk/make-a-complaint/">ico.org.uk</A>.
        </p>
      </Part>

      <Part n={8} title="Changes">
        <p>If we change how this site works, we will update this page and the date at the top.</p>
      </Part>
    </Page>
  );
}

export function Terms() {
  return (
    <Page
      title="Terms"
      lead="These are the terms for using this website. They are short on purpose. By using the site you agree to them."
      other={{ to: '/privacy', label: 'Read the privacy policy' }}
    >
      <Part n={1} title="About this site">
        <p>This website is run by The Experts Group. You can reach us at <Mail />.</p>
        <p>These terms cover the website only. If you become a partner in one of our brands, that relationship is covered by a separate written agreement, not by this page.</p>
      </Part>

      <Part n={2} title="Using the site">
        <p>You are welcome to browse the site and to share links to it. Please do not:</p>
        <List
          items={[
            <>use it for anything unlawful;</>,
            <>try to disrupt it, break into it or interfere with how it works;</>,
            <>copy large parts of it by automated means.</>,
          ]}
        />
      </Part>

      <Part n={3} title="What the site is, and is not">
        <p>The site is general information about The Experts Group, its brands and how partnership works. It is not financial, legal, tax or mortgage advice.</p>
        <p>
          Earnings shown on the site are illustrations, based on the assumptions stated beside them. Partners are self-employed.
          What you earn depends on the work you do and the fees you generate, and nothing on this site is a promise or guarantee of income.
        </p>
        <p>Nothing on the site is an offer of employment. Getting in touch, or applying for a role, does not create a contract between us.</p>
      </Part>

      <Part n={4} title="Our content">
        <p>
          The words, photographs, films, logos and brand names on this site belong to The Experts Group, its brands or their owners.
          You may view and share them for your own personal use. Please ask before using them for anything else.
        </p>
      </Part>

      <Part n={5} title="Other websites">
        <p>Where we link to other websites, such as social media, we do so for your convenience. We do not control them and are not responsible for what is on them.</p>
      </Part>

      <Part n={6} title="Our responsibility to you">
        <p>We work to keep the site accurate and available, but we cannot promise that it will always be free of mistakes or interruptions, and we may change or withdraw any part of it.</p>
        <p>
          As far as the law allows, we are not liable for loss arising from your use of the site or from relying on what is on it.
          Nothing in these terms limits any liability that cannot be limited by law.
        </p>
      </Part>

      <Part n={7} title="Your information">
        <p>How we handle personal information is set out in our <A to="/privacy">privacy policy</A>.</p>
      </Part>

      <Part n={8} title="The law that applies">
        <p>These terms are governed by the law of England and Wales, and the courts of England and Wales will deal with any dispute about them.</p>
      </Part>

      <Part n={9} title="Changes">
        <p>We may update these terms from time to time. The date at the top shows when they were last changed.</p>
      </Part>
    </Page>
  );
}
