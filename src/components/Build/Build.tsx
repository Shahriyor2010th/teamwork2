
import './Build.css';

export const Build = () => {
  return (
    <section className="sb-hero">
      <div className="sb-hero-container">
        <h1 className="sb-hero-title">
          <span className="sb-hero-title-muted">Build in a weekend, </span>
          <span className="sb-hero-title-highlight">scale to millions</span>
        </h1>

        <div className="sb-hero-actions">
          <a href="#start" className="sb-hero-btn">
            Start your project
          </a>
        </div>
      </div>
    </section>
  );
};

export default Build;