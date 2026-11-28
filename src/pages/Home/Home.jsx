import { Link } from 'react-router-dom'
import Button from '../../components/Button/Button.jsx'
import cornerDrip from '../../assets/corner-drip.png'
import sipDrip    from '../../assets/sip-drip.png'
import squadDrip  from '../../assets/squad-drip.png'
import heroImg    from '../../assets/hero.png'
import cornerImg  from '../../assets/corner.png'
import sipImg     from '../../assets/sip.jpg'
import squadImg   from '../../assets/squad.png'
import './Home.css'

export default function Home() {
  return (
    <main>

      {/* ══════════════════════════════════════════════════════════
          HERO — LOCKED. Do not modify.
      ══════════════════════════════════════════════════════════ */}
      <section className="hero" aria-label="Syntax and Sip — homepage hero">
        <div className="hero__content">
          <h1 className="hero__headline">FIND YOUR<br />CORNER.</h1>
          <p className="hero__tagline">A café designed around the way you work.</p>
          <div className="hero__ctas">
            <Button as="link" to="/space" variant="primary">BOOK A DESK</Button>
            <Button as="link" to="/fuel" variant="secondary">BUILD YOUR SIP</Button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 2 — THREE WAYS TO BELONG
          Journey cards with drip-edged photographs
      ══════════════════════════════════════════════════════════ */}
      <section className="journey" aria-labelledby="journey-heading">
        <div className="journey__header">
          <div>
            <span className="journey__label">THE JOURNEY</span>
            <h2 className="journey__header-heading" id="journey-heading">
              THREE WAYS<br />TO BELONG
            </h2>
          </div>
          <p className="journey__header-sub">
            A space to work, fuel to create,<br />and people who get it.
          </p>
        </div>

        <div className="journey__grid">

          <article className="journey-card">
            <div className="journey-card__image">
              <img src={cornerDrip} alt="Overhead view of a warm café workspace with a laptop and coffee" />
            </div>
            <div className="journey-card__content">
              <h3>FIND YOUR<br />CORNER</h3>
              <p>Browse the interactive floor map. Filter by power, quiet zones, Wi-Fi speed, and more.</p>
              <Link to="/space">EXPLORE THE MAP →</Link>
            </div>
          </article>

          <article className="journey-card">
            <div className="journey-card__image">
              <img src={sipDrip} alt="Five ceramic mugs of latte art arranged on a wooden table" />
            </div>
            <div className="journey-card__content">
              <h3>BUILD<br />YOUR SIP</h3>
              <p>Customise your drink from base to extras. Watch the price, caffeine, and calories update live.</p>
              <Link to="/fuel">START BUILDING →</Link>
            </div>
          </article>

          <article className="journey-card">
            <div className="journey-card__image">
              <img src={squadDrip} alt="Three students laughing together at a café table with laptops and coffee" />
            </div>
            <div className="journey-card__content">
              <h3>STUDY<br />TOGETHER</h3>
              <p>Create a squad session. Add members, assign orders, and split the bill however works.</p>
              <Link to="/squad">START A SQUAD →</Link>
            </div>
          </article>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 3 — SPACE: CHOOSE YOUR CORNER
          Espresso bg, editorial split: copy+metrics left, photo right
      ══════════════════════════════════════════════════════════ */}
      <section className="space-feat" aria-labelledby="space-feat-heading">
        <div className="space-feat__inner">

          <div className="space-feat__copy">
            <span className="section-eyebrow">SPACE</span>
            <h2 className="space-feat__heading" id="space-feat-heading">
              CHOOSE YOUR<br />CORNER.
            </h2>
            <p className="space-feat__desc">
              Every seat has live telemetry — Wi-Fi speed, noise level, power availability, and natural light. Filter the map and find exactly what you need before you arrive.
            </p>
            <div className="space-feat__metrics">
              <div className="space-feat__metric">
                <span className="space-feat__metric-num">18</span>
                <span className="space-feat__metric-label">SEATS</span>
              </div>
              <div className="space-feat__metric">
                <span className="space-feat__metric-num">6</span>
                <span className="space-feat__metric-label">FILTERS</span>
              </div>
              <div className="space-feat__metric">
                <span className="space-feat__metric-num">LIVE</span>
                <span className="space-feat__metric-label">TELEMETRY</span>
              </div>
            </div>
            <Button as="link" to="/space" variant="secondary">FIND A SEAT →</Button>
          </div>

          <div className="space-feat__photo-wrap">
            <img
              src={heroImg}
              alt="Warm café interior with people working, bookshelves and pendant lighting"
              className="space-feat__photo"
            />
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 4 — FUEL: BREW YOUR BRAINPOWER
          Cinematic split: photo left, espresso bg + copy right
      ══════════════════════════════════════════════════════════ */}
      <section className="fuel-feat" aria-labelledby="fuel-feat-heading">

        <div className="fuel-feat__photo-wrap">
          <img
            src={sipImg}
            alt="Overhead view of five ceramic mugs with intricate latte art on a wooden table"
            className="fuel-feat__photo"
          />
        </div>

        <div className="fuel-feat__copy">
          <span className="section-eyebrow section-eyebrow--light">FUEL</span>
          <h2 className="fuel-feat__heading" id="fuel-feat-heading">
            BREW YOUR<br />BRAINPOWER
          </h2>
          <p className="fuel-feat__desc">
            Build your drink from base to extras. Every selection updates your price, caffeine, and calories in real time.
          </p>
          <ul className="fuel-feat__menu" aria-label="Available drink bases">
            <li>ESPRESSO</li>
            <li>AMERICANO</li>
            <li>LATTE</li>
            <li>MATCHA</li>
            <li>COLD BREW</li>
          </ul>
          <Button as="link" to="/fuel" variant="secondary">BUILD YOURS →</Button>
        </div>

      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 5 — SQUAD: STUDY TOGETHER (Scrapbook)
          Warm paper bg, large heading + annotations left,
          Polaroid-style photos right, actual squad data preserved
      ══════════════════════════════════════════════════════════ */}
      <section className="squad-scrap" aria-labelledby="squad-scrap-heading">
        <div className="squad-scrap__inner">

          {/* Left: heading, annotations, order table, CTA */}
          <div className="squad-scrap__copy">
            <span className="section-eyebrow">SQUAD</span>
            <h2 className="squad-scrap__heading" id="squad-scrap-heading">
              STUDY<br />TOGETHER.
            </h2>

            {/* Handwritten-style annotation */}
            <p className="squad-annotation" aria-hidden="true">
              your crew, your tab ☕
            </p>

            <div className="squad-scrap__table" role="table" aria-label="Example squad order">
              <div className="squad-row" role="row">
                <span className="squad-row__name" role="cell">Priya</span>
                <span className="squad-row__drink" role="cell">Oat Latte + Vanilla</span>
                <span className="squad-row__amt"   role="cell">₹210</span>
              </div>
              <div className="squad-row" role="row">
                <span className="squad-row__name" role="cell">Arjun</span>
                <span className="squad-row__drink" role="cell">Cold Brew</span>
                <span className="squad-row__amt"   role="cell">₹180</span>
              </div>
              <div className="squad-row" role="row">
                <span className="squad-row__name" role="cell">Kavya</span>
                <span className="squad-row__drink" role="cell">Matcha + Oat Milk</span>
                <span className="squad-row__amt"   role="cell">₹230</span>
              </div>
              <div className="squad-total" role="row">
                <span className="squad-total__label" role="cell">TOTAL</span>
                <span className="squad-total__amt"   role="cell">₹620</span>
              </div>
            </div>

            {/* Annotated split phrase */}
            <p className="squad-split-note" aria-label="Split equally, by order, or custom — you decide.">
              Split equally? By order? You decide.
            </p>

            <Link to="/squad" className="squad-scrap__cta">START A SQUAD →</Link>
          </div>

          {/* Right: Polaroid collage */}
          <div className="squad-scrap__collage" aria-hidden="true">
            <div className="squad-polaroid squad-polaroid--a">
              <img src={squadImg} alt="" className="squad-polaroid__img" />
              <span className="squad-polaroid__cap">the crew</span>
            </div>
            <div className="squad-polaroid squad-polaroid--b">
              <img src={cornerImg} alt="" className="squad-polaroid__img" />
              <span className="squad-polaroid__cap">our corner</span>
            </div>
            <div className="squad-tape squad-tape--1" />
            <div className="squad-tape squad-tape--2" />
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 6 — OUR STORY
          Deep coffee-brown editorial split: photo left, copy right
      ══════════════════════════════════════════════════════════ */}
      <section className="story-split" aria-labelledby="story-split-heading">

        <div className="story-split__photo-wrap">
          <img
            src={cornerImg}
            alt="Warm café workspace with laptop, notebook and coffee"
            className="story-split__photo"
          />
        </div>

        <div className="story-split__copy">
          <div className="story-split__eyebrow-row">
            <span className="section-eyebrow section-eyebrow--light">OUR STORY</span>
            <span className="story-split__rule" aria-hidden="true" />
          </div>
          <h2 className="story-split__heading" id="story-split-heading">
            BUILT FOR FOCUS,<br />FUELED BY<br />COFFEE.
          </h2>
          <p className="story-split__desc">
            We kept looking for a place where we could settle in for four hours and actually get things done. Not a library. Not a loud bar. Somewhere that understood both the coffee and the code. So we built it.
          </p>
          <Link to="/story" className="story-split__cta">READ OUR STORY</Link>
        </div>

      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 7 — FINAL CTA
          Cream bg, heading + actions left, overlapping photos right
      ══════════════════════════════════════════════════════════ */}
      <section className="final-cta" aria-labelledby="final-cta-heading">
        <div className="final-cta__inner">

          <div className="final-cta__copy">
            <h2 className="final-cta__heading" id="final-cta-heading">
              READY TO FIND<br />YOUR CORNER?
            </h2>
            <div className="final-cta__actions">
              <Button as="link" to="/space" variant="primary">BOOK A DESK</Button>
              <Link to="/fuel" className="final-cta__link">BUILD YOUR SIP →</Link>
            </div>
          </div>

          <div className="final-cta__photos" aria-hidden="true">
            <div className="cta-photo cta-photo--back">
              <img src={squadImg} alt="" />
            </div>
            <div className="cta-photo cta-photo--front">
              <img src={cornerImg} alt="" />
            </div>
          </div>

        </div>
      </section>

    </main>
  )
}
