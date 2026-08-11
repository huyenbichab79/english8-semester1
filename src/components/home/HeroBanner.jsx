import "../../styles/hero-collage.css";

export default function HeroBanner({ nextItem, onContinue }) {
  const nextLabel = nextItem?.label || "Unit 1";
  const nextTitle = nextItem?.title || "Leisure Activities";

  return (
    <article className="hero-banner hero-banner--collage">
      <img
        className="hero-banner__image hero-banner__image--collage"
        src="/images/home/hero-semester1-collage.webp"
        alt="A modern collage of Grade 8 students learning, exercising, exploring culture and enjoying healthy activities"
      />

      <div className="hero-banner__copy hero-banner__copy--collage">
        <span className="hero-banner__eyebrow hero-banner__eyebrow--collage">
          Semester I · Units 1–6
        </span>

        <h2>
          Let’s learn English
          <br />
          and explore the world!
        </h2>

        <p>
          Communicate <i /> Understand <i /> Share <i /> Succeed
        </p>

        <button
          type="button"
          className="hero-banner__button hero-banner__button--collage"
          onClick={onContinue}
        >
          Keep going! <span aria-hidden="true">🚀</span>
        </button>

        <span className="hero-banner__next hero-banner__next--collage">
          Next: {nextLabel} · {nextTitle}
        </span>
      </div>
    </article>
  );
}
