import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Clock, CupSoda, Leaf, Armchair, Navigation, Phone, ShoppingBag } from 'lucide-react';

import SplitText from './components/reactbits/SplitText.jsx';
import CircularText from './components/reactbits/CircularText.jsx';
import { ScrollVelocity } from './components/reactbits/ScrollVelocity.jsx';
import BounceCards from './components/reactbits/BounceCards.jsx';
import { StaggeredMenu } from './components/reactbits/StaggeredMenu.jsx';
import Magnet from './components/reactbits/Magnet.jsx';

import { BUSINESS, HOURS, MENU, PRESS, TICKER } from './data.js';
import { goTo, initSmoothScroll, prefersReducedMotion } from './scroll.js';

import heroImg from './assets/img/shopfront-sunny.webp';
import doorImg from './assets/img/shopfront-door.webp';
import flatlayImg from './assets/img/flatlay-wrap.webp';
import plateImg from './assets/img/falafel-plate.webp';
import juiceImg from './assets/img/plate-juice-bread.webp';
import mezzeImg from './assets/img/mezze-table.webp';
import friendsImg from './assets/img/friends-table.webp';

gsap.registerPlugin(ScrollTrigger);

const NAV = [
  { id: 'menu', label: 'Menu' },
  { id: 'corner', label: 'The corner' },
  { id: 'pictures', label: 'Pictures' },
  { id: 'find-us', label: 'Find us' },
];

const MARK_URI =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='34' height='34'><g transform='rotate(35 20 22)'><ellipse cx='20' cy='24' rx='9' ry='14' fill='#5B1F72'/><path d='M20 11V3' stroke='#2E8B4E' stroke-width='3.5' stroke-linecap='round'/><path d='M10.5 13Q20 6 29.5 13Q25 18 20 16Q15 18 10.5 13Z' fill='#2E8B4E'/></g></svg>`
  );

function useMedia(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatches(mq.matches);
    mq.addEventListener('change', on);
    on();
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return matches;
}

function useViewportWidth() {
  const [w, setW] = useState(() => window.innerWidth);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return w;
}

function Aubergine({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <g transform="rotate(35 20 22)">
        <ellipse cx="20" cy="24" rx="9" ry="14" fill="currentColor" />
        <path d="M20 11V3" stroke="var(--leaf)" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M10.5 13Q20 6 29.5 13Q25 18 20 16Q15 18 10.5 13Z" fill="var(--leaf)" />
      </g>
    </svg>
  );
}

function NavLink({ id, children, className }) {
  return (
    <a
      className={className}
      href={`#${id}`}
      onClick={(e) => {
        e.preventDefault();
        goTo(id);
      }}
    >
      {children}
    </a>
  );
}

/* ───────────────────────── Header ───────────────────────── */
function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className="site-header" data-scrolled={scrolled || undefined}>
      <NavLink id="top" className="brand">
        <Aubergine className="brand__mark" />
        <span className="brand__name">
          Baba Ganoush <em>Kitchen</em>
        </span>
      </NavLink>
      <nav aria-label="Main" className="site-nav">
        <ul>
          {NAV.map((n) => (
            <li key={n.id}>
              <NavLink id={n.id}>{n.label}</NavLink>
            </li>
          ))}
        </ul>
        <a className="btn btn--ink btn--sm" href={BUSINESS.phoneHref}>
          <Phone size={18} aria-hidden="true" /> {BUSINESS.phoneDisplay}
        </a>
      </nav>
    </header>
  );
}

function MobileMenu() {
  const wrapRef = useRef(null);
  // The official panel is only aria-hidden when closed, so its links stay tabbable. Make it inert too.
  useEffect(() => {
    const panel = wrapRef.current?.querySelector('#staggered-menu-panel');
    if (!panel) return;
    const sync = () => { panel.inert = panel.getAttribute('aria-hidden') === 'true'; };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(panel, { attributes: true, attributeFilter: ['aria-hidden'] });
    return () => mo.disconnect();
  }, []);
  // Close the official StaggeredMenu after an item is chosen by pressing its own toggle.
  const onClick = (e) => {
    const link = e.target.closest('a.sm-panel-item');
    if (!link) return;
    e.preventDefault();
    const id = link.getAttribute('href').slice(1);
    wrapRef.current?.querySelector('.sm-toggle')?.click();
    setTimeout(() => goTo(id), 350);
  };
  return (
    <div ref={wrapRef} onClick={onClick} className="mobile-menu">
      <StaggeredMenu
        isFixed
        position="right"
        logoUrl={MARK_URI}
        colors={['#D62E7A', '#5B1F72']}
        accentColor="#D62E7A"
        menuButtonColor="#2A0F33"
        openMenuButtonColor="#2A0F33"
        items={[{ label: 'Top', link: '#top', ariaLabel: 'Back to the top' }, ...NAV.map((n) => ({ label: n.label, link: `#${n.id}`, ariaLabel: `Go to ${n.label}` }))]}
        socialItems={[
          { label: 'Instagram', link: BUSINESS.instagram },
          { label: 'Facebook', link: BUSINESS.facebook },
        ]}
      />
    </div>
  );
}

/* ───────────────────────── Hero ───────────────────────── */
function Hero() {
  const root = useRef(null);
  const wide = useMedia('(min-width: 900px)');

  // The official SplitText puts aria-label on plain <span>s, which ARIA forbids.
  // The <h1> carries the accessible name instead; the animated pieces are hidden from assistive tech.
  useEffect(() => {
    const h1 = root.current?.querySelector('h1');
    if (!h1) return;
    const fix = () => h1.querySelectorAll('.hero__line[aria-label]').forEach((el) => {
      el.removeAttribute('aria-label');
      el.setAttribute('aria-hidden', 'true');
    });
    fix();
    const mo = new MutationObserver(fix);
    mo.observe(h1, { attributes: true, attributeFilter: ['aria-label'], subtree: true });
    return () => mo.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.hero__arch', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.1 }, 0.1)
        .fromTo('.hero__arch img', { scale: 1.25 }, { scale: 1.02, duration: 1.6 }, 0.1)
        .from('.hero__stamp', { scale: 0, rotate: -40, duration: 0.9, ease: 'back.out(1.6)' }, 0.8)
        .from('.hero__note', { opacity: 0, y: 12, duration: 0.8 }, 1.0)
        .from('.hero__lede > *', { opacity: 0, y: 22, duration: 0.8, stagger: 0.1 }, 0.55);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="top" ref={root} aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="hand hero__note" aria-hidden="true">
            “Welcome to Jerusalem Falafel, the capital of the world.”
            <svg viewBox="0 0 120 60" className="hero__arrow" focusable="false">
              <path d="M4 8 C 40 2, 90 12, 108 46" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M92 40 L109 49 L112 29" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </p>
          <h1 id="hero-title" className="hero__title" aria-label="Baba Ganoush Kitchen, Jerusalem Falafel">
            <SplitText text="Baba" tag="span" className="hero__line" splitType="chars" effect="rise" delay={45} duration={1} textAlign="left" trigger="load" />
            <SplitText text="Ganoush" tag="span" className="hero__line" splitType="chars" effect="rise" delay={45} duration={1} textAlign="left" trigger="load" />
            <span className="hero__sub" aria-hidden="true">
              <em className="hl">Kitchen</em> <span className="hero__sub-small">Jerusalem Falafel</span>
            </span>
          </h1>
          <div className="hero__lede">
            <p className="lede">
              Vegan and vegetarian Middle Eastern food, made fresh on a very purple corner in St&nbsp;Paul’s, Bristol. Falafel wraps, mezze, halloumi and fresh juice.
            </p>
            <div className="hero__cta">
              <Magnet padding={60} magnetStrength={4} maxOffset={10} wrapperClassName="magnet">
                <NavLink id="menu" className="btn btn--saffron">
                  See what’s on the board
                </NavLink>
              </Magnet>
              <a className="btn btn--ghost" href={BUSINESS.phoneHref}>
                <Phone size={18} aria-hidden="true" /> Phone orders welcome
              </a>
            </div>
            <p className="hero__hours">
              <Clock size={18} aria-hidden="true" />
              <span>
                Tuesday to Sunday, 12pm – 3pm. <strong>Closed on Mondays.</strong>{' '}
                <NavLink id="find-us" className="textlink">Check before you travel</NavLink>
              </span>
            </p>
          </div>
        </div>

        <div className="hero__art">
          <div className="hero__arch-back" aria-hidden="true" />
          <div className="hero__arch">
            <img
              src={heroImg}
              width="1000"
              height="979"
              alt="The corner shop on St Nicholas Road, hand-painted with giant fruit and aubergines, a purple awning and customers queuing in the sun"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="hero__stamp">
            <CircularText
              text="FALAFEL • MEZZE • WRAPS • FRESH JUICE • "
              size={wide ? 168 : 124}
              fontSize={wide ? 17 : 13}
              fontWeight={800}
              letterSpacing={2}
              spinDuration={26}
              onHover="slowDown"
              className="stamp"
            >
              <Leaf size={wide ? 34 : 26} aria-hidden="true" />
            </CircularText>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Ticker ───────────────────────── */
function Ticker() {
  const text = TICKER.join('  ✦  ');
  return (
    <section className="ticker" aria-hidden="true">
      <div className="awning" />
      <ScrollVelocity
        texts={[text + '  ✦ ', text + '  ✦ ']}
        velocity={55}
        numCopies={4}
        className="ticker__text"
        fontSize="clamp(2.4rem, 5.6vw, 5rem)"
        outlineAlternate
        damping={60}
        stiffness={300}
      />
    </section>
  );
}

/* ───────────────────────── The corner (about) ───────────────────────── */
const FACTS = [
  { icon: Leaf, title: 'Vegan & vegetarian', text: 'All plant-based, with halloumi for vegetarians.' },
  { icon: ShoppingBag, title: 'Take away or phone ahead', text: `Phone orders welcome on ${BUSINESS.phoneDisplay}.` },
  { icon: Armchair, title: 'Tables out front', text: 'Eat on the pavement, under the painted awning.' },
  { icon: CupSoda, title: 'Juice & coffee', text: 'Fresh juice and organic coffee at the counter.' },
];

function Corner() {
  return (
    <section className="corner" id="corner" aria-labelledby="corner-title">
      <div className="wrap corner__grid">
        <div className="corner__text" data-reveal>
          <p className="eyebrow">The corner</p>
          <h2 id="corner-title" className="display">
            Made to be <span className="hl hl--pickle">shared.</span>
          </h2>
          <p className="lede">
            Baba Ganoush Kitchen cooks authentic Mediterranean and Middle Eastern food, freshly prepared and unashamedly vegetable-forward. Falafel is the headline act, but the tahini, the pickles and the homemade chilli sauce do plenty of the talking.
          </p>
          <p>
            Grab a wrap to go, pull up a stool for a mezze spread, or ring ahead and collect. Look for the purple corner with the fruit painted all over it. You won’t miss it.
          </p>
        </div>

        <div className="corner__art" data-reveal>
          <div className="corner__flatlay">
            <img src={flatlayImg} width="1170" height="644" loading="lazy" decoding="async" alt="A falafel wrap laid open on its paper, surrounded by hummus topped with sumac, a plate of falafel with pink pickled turnip, spicy potatoes and a mezze box" data-parallax="6" />
          </div>
          <div className="corner__plate">
            <img src={plateImg} width="800" height="771" loading="lazy" decoding="async" alt="A plate of falafel drizzled with tahini beside hummus, chickpeas, tomato and pickles" data-parallax="10" />
          </div>
          <p className="hand corner__note" aria-hidden="true">tahini on everything.</p>
        </div>
      </div>

      <ul className="wrap facts" role="list">
        {FACTS.map(({ icon: Icon, title, text }) => (
          <li key={title} data-reveal>
            <Icon size={30} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────────────────────── Menu ───────────────────────── */
function Menu() {
  const [active, setActive] = useState(MENU[0].id);
  const panelRef = useRef(null);
  const tabRefs = useRef({});
  const current = MENU.find((m) => m.id === active);

  useEffect(() => {
    if (prefersReducedMotion() || !panelRef.current) return;
    gsap.fromTo(panelRef.current.querySelectorAll('[data-item]'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, ease: 'power3.out', overwrite: true });
  }, [active]);

  const onKey = (e) => {
    const i = MENU.findIndex((m) => m.id === active);
    let n = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (i + 1) % MENU.length;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (i - 1 + MENU.length) % MENU.length;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = MENU.length - 1;
    if (n === null) return;
    e.preventDefault();
    setActive(MENU[n].id);
    tabRefs.current[MENU[n].id]?.focus();
  };

  return (
    <section className="menu" id="menu" aria-labelledby="menu-title">
      <div className="wrap menu__grid">
        <div className="menu__side" data-reveal>
          <p className="eyebrow eyebrow--saffron">The board</p>
          <h2 id="menu-title" className="display">What’s on the board</h2>
          <div className="tabs" role="tablist" aria-label="Menu sections" aria-orientation="vertical" onKeyDown={onKey}>
            {MENU.map((m, i) => (
              <button
                key={m.id}
                ref={(el) => (tabRefs.current[m.id] = el)}
                role="tab"
                id={`tab-${m.id}`}
                aria-selected={active === m.id}
                aria-controls={`panel-${m.id}`}
                tabIndex={active === m.id ? 0 : -1}
                className="tab"
                onClick={() => setActive(m.id)}
              >
                <span className="tab__n hand" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="tab__label">{m.label}</span>
              </button>
            ))}
          </div>
          <div className="menu__photo" aria-hidden="false">
            <img src={juiceImg} width="800" height="1039" loading="lazy" decoding="async" alt="A white plate piled with falafel, vine leaves, spicy potatoes, baba ganoush and salad, with a tall glass of orange juice and a basket of flatbread" />
          </div>
        </div>

        <div className="menu__panel" role="tabpanel" id={`panel-${current.id}`} aria-labelledby={`tab-${current.id}`} tabIndex={0} ref={panelRef}>
          <p className="menu__blurb">{current.blurb}</p>
          <ul className="dishes" role="list">
            {current.items.map((it) => (
              <li key={it.name} data-item>
                <div className="dish__head">
                  <h3 className="dish__name">{it.name}</h3>
                  {it.tag && (
                    <span className="tag">
                      <Leaf size={14} aria-hidden="true" /> {it.tag}
                    </span>
                  )}
                  {it.price && <span className="dish__price">{it.price}</span>}
                </div>
                <p className="dish__desc">{it.desc}</p>
              </li>
            ))}
          </ul>
          {current.note && <p className="hand menu__note">{current.note}</p>}
          <p className="menu__fine">Allergies or questions? Ask the team at the counter. Today’s prices are on the board in the shop.</p>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Pictures ───────────────────────── */
function Pictures() {
  const w = useViewportWidth();
  const small = w < 700;
  const containerWidth = small ? Math.min(w - 40, 360) : w < 1000 ? 640 : 760;
  const cardSize = small ? 172 : w < 1000 ? 200 : 250;
  const spread = small ? Math.round((containerWidth - 172) / 4) : w < 1000 ? 102 : 127;
  return (
    <section className="pictures" id="pictures" aria-labelledby="pictures-title">
      <div className="wrap pictures__grid">
        <div className="pictures__text" data-reveal>
          <p className="eyebrow">Pictures</p>
          <h2 id="pictures-title" className="display">
            Tables, tahini &amp; <span className="hl">good company.</span>
          </h2>
          <p className="lede">Mezze that never fits on one plate, juice in tall glasses, and a long table of people who came for a quick wrap and stayed.</p>
          <p className="hand pictures__hint" aria-hidden="true">give them a nudge →</p>
        </div>
        <div className="pictures__cards" data-reveal>
          <BounceCards
            key={`${containerWidth}-${cardSize}`}
            images={[
              { src: mezzeImg, alt: 'A table of mezze: baba ganoush on a blue and white plate, fattoush salad, falafel in a bowl and fried halloumi' },
              { src: plateImg, alt: 'Falafel drizzled with tahini on a bed of hummus, chickpeas and tomato' },
              { src: juiceImg, alt: 'A plate of falafel, dolmados and spicy potatoes with orange juice and flatbread' },
              { src: flatlayImg, alt: 'Falafel wrap and sides seen from above' },
              { src: friendsImg, alt: 'Three friends smiling at a long wooden table covered in falafel, hummus and mezze' },
            ]}
            containerWidth={containerWidth}
            containerHeight={small ? 320 : 440}
            cardSize={cardSize}
            spread={spread}
            rotation={9}
            arc={small ? 8 : 22}
            borderWidth={small ? 5 : 7}
            borderColor="#FCF5E6"
            radius={small ? 14 : 20}
            pushDistance={small ? 60 : 140}
            animationDelay={0.2}
          />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Find us ───────────────────────── */
function FindUs() {
  return (
    <section className="find" id="find-us" aria-labelledby="find-title">
      <div className="wrap find__grid">
        <div className="find__main" data-reveal>
          <p className="eyebrow eyebrow--saffron">Find us</p>
          <h2 id="find-title" className="display find__title">
            {BUSINESS.addressLines.map((l) => (
              <span key={l} className="find__line">{l}</span>
            ))}
          </h2>
          <p className="lede">Look for the purple corner with the fruit painted all over it, and tables out on the pavement.</p>
          <div className="find__cta">
            <Magnet padding={50} magnetStrength={4} maxOffset={8} wrapperClassName="magnet">
              <a className="btn btn--saffron" href={BUSINESS.directionsHref} target="_blank" rel="noopener noreferrer">
                <Navigation size={18} aria-hidden="true" /> Get directions <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
            </Magnet>
            <a className="btn btn--cream" href={BUSINESS.phoneHref}>
              <Phone size={18} aria-hidden="true" /> {BUSINESS.phoneDisplay}
            </a>
          </div>

          <div className="hours" data-reveal>
            <h3 className="hours__title">Opening hours</h3>
            <dl>
              {HOURS.map((h) => (
                <div key={h.day} className={h.time ? 'hours__row' : 'hours__row hours__row--closed'}>
                  <dt>{h.day}</dt>
                  <dd>{h.time ?? 'Closed'}</dd>
                </div>
              ))}
            </dl>
            <p className="hours__note">Hours can change. Please call <a className="textlink" href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a> to check before you set off.</p>
          </div>
        </div>

        <figure className="find__art" data-reveal>
          <div className="find__door">
            <img src={doorImg} width="900" height="875" loading="lazy" decoding="async" alt="The shop’s purple and yellow doorway under a painted mural of fruit, with a blue sign reading Welcome to Jerusalem Falafel, the capital of the world" />
          </div>
          <blockquote className="find__quote">
            <p>Welcome to Jerusalem Falafel, the capital of the world.</p>
            <footer>Painted above our front door</footer>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}

/* ───────────────────────── Footer ───────────────────────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer__word" aria-hidden="true">
          Baba Ganoush Kitchen
        </p>
        <div className="footer__cols">
          <div>
            <h2 className="footer__h">Visit</h2>
            <address>
              {BUSINESS.addressLines.map((l) => (
                <span key={l}>{l}<br /></span>
              ))}
            </address>
          </div>
          <div>
            <h2 className="footer__h">Call</h2>
            <p><a className="textlink" href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a></p>
            <p>
              <a className="textlink" href={BUSINESS.deliveroo} target="_blank" rel="noopener noreferrer">
                Also on Deliveroo <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
          <div>
            <h2 className="footer__h">Follow</h2>
            <p>
              <a className="textlink" href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer">
                Instagram {BUSINESS.instagramHandle} <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
            <p>
              <a className="textlink" href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer">
                Facebook <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
          <div>
            <h2 className="footer__h">Written about</h2>
            <ul role="list" className="footer__press">
              {PRESS.map((p) => (
                <li key={p.href}>
                  <a className="textlink" href={p.href} target="_blank" rel="noopener noreferrer">
                    {p.label} <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="footer__fine">
          <span>© {new Date().getFullYear()} Baba Ganoush Kitchen – Jerusalem Falafel</span>
          <NavLink id="top" className="textlink">Back to top</NavLink>
        </p>
      </div>
    </footer>
  );
}

/* ───────────────────────── App ───────────────────────── */
export default function App() {
  const isMobile = useMedia('(max-width: 899px)');

  useEffect(() => initSmoothScroll(), []);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, { y: 36, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
      gsap.utils.toArray('[data-parallax]').forEach((img) => {
        const amt = parseFloat(img.dataset.parallax) || 6;
        gsap.fromTo(img, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus(); }}>Skip to content</a>
      {isMobile ? <MobileMenu /> : <Header />}
      <main id="main" tabIndex={-1}>
        <Hero />
        <Ticker />
        <Menu />
        <Corner />
        <Pictures />
        <FindUs />
      </main>
      <Footer />
    </>
  );
}
