import b from '../content/business.json';
import programs from '../content/programs.json';
import faqs from '../content/faqs.json';

const FACEBOOK_URL =
  'https://www.facebook.com/p/ABC-Adventures-Daycare-LLC-61568091456573/';

export const pages = [
  { path: '/', label: 'Home' },
  { path: '/programs', label: 'Age groups' },
  { path: '/about', label: 'Our center' },
  { path: '/faqs', label: 'FAQs' },
  { path: '/contact', label: 'Contact' }
];

export function title(path: string) {
  return `${pages.find(p => p.path === path)?.label ?? 'Page not found'} | ${b.name}`;
}

function Nav({ path }: { path: string }) {
  return (
    <>
      {pages.map(p => (
        <a
          key={p.path}
          href={p.path}
          aria-current={path === p.path ? 'page' : undefined}
        >
          {p.label}
        </a>
      ))}
    </>
  );
}

/* =========================================================
   FACEBOOK ICON
   ========================================================= */

function FacebookLink() {
  return (
    <a
      className="facebookLink"
      href={FACEBOOK_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Follow ABC Adventures Daycare on Facebook"
      title="Follow us on Facebook"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.414c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.972h-1.513c-1.491 0-1.956.931-1.956 1.956v2.164h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
      </svg>
    </a>
  );
}

function Call() {
  return (
    <a className="btn" href={`tel:${b.tel}`}>
      Call the center <span aria-hidden="true">↗</span>
    </a>
  );
}

function Ages() {
  return (
    <div className="ages">
      {programs.map((p, i) => (
        <article className={`age age${i}`} key={p.name}>
          <div className="ageicon" aria-hidden="true">
            {p.icon}
          </div>

          <span className="small">{p.age}</span>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
        </article>
      ))}
    </div>
  );
}

function Source() {
  return (
    <a
      className="source"
      href={b.source}
      target="_blank"
      rel="noopener noreferrer"
    >
      Oklahoma Child Care Locator ↗
    </a>
  );
}

function Intro({
  label,
  heading,
  children
}: {
  label: string;
  heading: string;
  children: string;
}) {
  return (
    <section className="intro wrap">
      <span className="eyebrow">{label}</span>
      <h1>{heading}</h1>
      <p>{children}</p>
    </section>
  );
}

function CTA() {
  return (
    <section className="cta wrap">
      <div>
        <span className="eyebrow">Say hello</span>

        <h2>Every family has a different story.</h2>

        <p>
          Ask about current enrollment, care arrangements and
          visiting the center.
        </p>
      </div>

      <Call />
    </section>
  );
}

/* =========================================================
   HOME PAGE
   ========================================================= */

function Home() {
  return (
    <>
      <section className="hero wrap">
        <div className="heroCopy">
          <span className="eyebrow">
            Valliant, Oklahoma · Child care
          </span>

          <h1>
            Big adventures.
            <br />
            <em>Little learners.</em>
          </h1>

          <p>
            Discover child care options in Valliant, Oklahoma,
            from the earliest months to school-age years.
            Find the information you need for your next step.
          </p>

          <div className="actions">
            <a className="btn" href="/programs">
              Explore age groups ↗
            </a>

            <a className="secondary" href="/contact">
              Get in touch
            </a>
          </div>
        </div>

        <div className="heroPicture">
          <img
            src="/adventure.svg"
            alt="Illustration of alphabet blocks along a winding adventure trail"
            width="560"
            height="400"
          />

          <div className="pictureCaption">
            <span>01 / THE ADVENTURE STARTS HERE</span>

            <strong>A world of discovery.</strong>
          </div>
        </div>
      </section>

      <div className="facts">
        <div className="wrap factGrid">
          <div>
            <span>01</span>
            <strong>Infants & up</strong>
            <small>State-listed age groups</small>
          </div>

          <div>
            <span>02</span>
            <strong>Monday–Friday</strong>
            <small>{b.hours}</small>
          </div>

          <div>
            <span>03</span>
            <strong>Subsidy accepted</strong>
            <small>State-listed participation</small>
          </div>

          <div>
            <span>04</span>
            <strong>Year-round</strong>
            <small>Daytime care</small>
          </div>
        </div>
      </div>

      <section className="wrap section">
        <div className="sectionHead">
          <div>
            <span className="eyebrow">
              Growing together
            </span>

            <h2>Every age is a new adventure.</h2>
          </div>

          <p>
            Explore the age groups in the state listing,
            then ask the center about current arrangements.
          </p>
        </div>

        <Ages />
      </section>

      <section className="community">
        <div className="wrap split">
          <div className="rainbow" aria-hidden="true">
            <span>A B C</span>
          </div>

          <div>
            <span className="eyebrow">Close to home</span>

            <h2>Your next stop: Valliant.</h2>

            <p>
              Find the center at {b.address}. Get in touch
              for up-to-date details about care, tuition
              and enrollment.
            </p>

            <a className="secondary" href="/about">
              More about the center ↗
            </a>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

/* =========================================================
   PROGRAMS PAGE
   ========================================================= */

function Programs() {
  return (
    <>
      <Intro
        label="Ages & stages"
        heading="Growing at every age."
      >
        These are the age categories listed by Oklahoma
        Human Services, not descriptions of a verified
        curriculum.
      </Intro>

      <section className="wrap section">
        <Ages />

        <p className="note">
          Contact the center to confirm current age limits,
          classroom schedules and available spaces. <Source />
        </p>
      </section>

      <CTA />
    </>
  );
}

/* =========================================================
   ABOUT PAGE
   ========================================================= */

function About() {
  return (
    <>
      <Intro
        label="Our center"
        heading="A part of the Valliant community."
      >
        Get to know the state-listed information about
        ABC Adventures Daycare.
      </Intro>

      <section className="wrap section split">
        <div>
          <h2>Helpful details for families.</h2>

          <p>
            ABC Adventures Daycare is listed as a child
            care center in Oklahoma Human Services'
            public directory.
          </p>

          <p>
            Ask the center directly about staff, curriculum,
            daily routines and visits. The public licensing
            record also includes complaint and monitoring history.
          </p>

          <Source />
        </div>

        <div className="info">
          <dl>
            <dt>Location</dt>
            <dd>{b.address}</dd>

            <dt>License number</dt>
            <dd>{b.license}</dd>

            <dt>State-listed director</dt>
            <dd>{b.director}</dd>

            <dt>State quality level</dt>
            <dd>{b.quality} (not a customer rating)</dd>

            <dt>State-listed capacity</dt>
            <dd>{b.capacity} children (not current openings)</dd>

            <dt>Care arrangements</dt>
            <dd>Year-round, daytime</dd>
          </dl>
        </div>
      </section>

      <CTA />
    </>
  );
}

/* =========================================================
   FAQ PAGE
   ========================================================= */

function FAQs() {
  return (
    <>
      <Intro
        label="Family questions"
        heading="Good questions, helpful answers."
      >
        Find the basics, and contact the center for anything
        that may change.
      </Intro>

      <section className="wrap section faq">
        {faqs.map(f => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}

        <p>
          <Source />
        </p>
      </section>

      <CTA />
    </>
  );
}

/* =========================================================
   CONTACT PAGE
   ========================================================= */

function Contact() {
  return (
    <>
      <Intro
        label="Contact"
        heading="Start with a simple hello."
      >
        Reach out to ask about enrollment, current care
        arrangements or a visit.
      </Intro>

      <section className="wrap section split">
        <div className="contactLinks">
          <h2>Find us.</h2>

          <a href={`tel:${b.tel}`}>
            <small>Phone</small>
            {b.phone}
          </a>

          <a href={`mailto:${b.email}`}>
            <small>Email</small>
            {b.email}
          </a>

          <a
            href={b.maps}
            target="_blank"
            rel="noopener noreferrer"
          >
            <small>Directions ↗</small>
            {b.address}
          </a>
        </div>

        <div className="info">
          <h2>Opening hours</h2>

          <dl>
            <dt>Monday–Friday</dt>
            <dd>{b.hours}</dd>

            <dt>Saturday & Sunday</dt>
            <dd>Closed</dd>
          </dl>

          <p>State-listed hours; call before visiting.</p>

          <Source />
        </div>
      </section>
    </>
  );
}

/* =========================================================
   MAIN APP
   ========================================================= */

export default function App({ path }: { path: string }) {
  const current = path.replace(/\/$/, '') || '/';

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      {/* HEADER */}

      <header>
        <div className="wrap header">
          <a href="/" className="brand">
            <img
              src="/logo.webp"
              alt={b.name}
              width="1050"
              height="350"
            />
          </a>

          <nav
            className="desktop"
            aria-label="Main navigation"
          >
            <Nav path={current} />
          </nav>

          <a className="headerCall" href={`tel:${b.tel}`}>
            Call us ↗
          </a>

          <details className="mobile">
            <summary>Menu</summary>

            <nav aria-label="Mobile navigation">
              <Nav path={current} />

              <a href={`tel:${b.tel}`}>
                Call {b.phone}
              </a>
            </nav>
          </details>
        </div>
      </header>

      {/* MAIN CONTENT */}

      <main id="main">
        {current === '/' ? (
          <Home />
        ) : current === '/programs' ? (
          <Programs />
        ) : current === '/about' ? (
          <About />
        ) : current === '/faqs' ? (
          <FAQs />
        ) : current === '/contact' ? (
          <Contact />
        ) : (
          <Intro label="404" heading="Page not found">
            Use the navigation to return to the website.
          </Intro>
        )}
      </main>

      {/* FOOTER */}

      <footer>
        <div className="wrap footer">

          {/* LOGO AND SOCIAL MEDIA */}

          <div>
            <a href="/" className="footerBrand">
              <img
                src="/logo.webp"
                alt={b.name}
                width="1050"
                height="350"
              />
            </a>

            <p>
              Child care information for families in
              Valliant, Oklahoma.
            </p>

            <div className="footerSocials">
              <FacebookLink />
            </div>
          </div>

          {/* FOOTER NAVIGATION */}

          <div>
            <h3>Explore</h3>

            <nav aria-label="Footer navigation">
              <Nav path={current} />
            </nav>
          </div>

          {/* FOOTER CONTACT */}

          <div>
            <h3>Contact</h3>

            <p>{b.address}</p>

            <a href={`tel:${b.tel}`}>
              {b.phone}
            </a>

            <br />

            <a href={`mailto:${b.email}`}>
              {b.email}
            </a>

            <br />

            <Source />
          </div>
        </div>

        <div className="wrap copyright">
          © {new Date().getFullYear()} {b.name} · Please
          confirm current details directly with the center.
        </div>
      </footer>
    </>
  );
}