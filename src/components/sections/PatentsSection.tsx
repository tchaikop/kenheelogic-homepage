import { patentPortfolioCards, patentsIntro } from '../../data/patents';

export function PatentsSection() {
  return (
    <section className="section" id={patentsIntro.sectionId} aria-labelledby="patents-title">
      <div className="section-heading">
        <p className="eyebrow">{patentsIntro.eyebrow}</p>
        <h2 id="patents-title">{patentsIntro.title}</h2>
        <p>{patentsIntro.description}</p>
      </div>

      <div className="patent-portfolio-grid" aria-label="캔히로직 특허출원 포트폴리오 구성">
        {patentPortfolioCards.map((card) => {
          const isExternal = Boolean(card.external);
          const ctaMark = isExternal ? '↗' : '→';
          const content = (
            <>
              <span className="patent-portfolio-label">{card.label}</span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              {card.cta ? <span className="patent-portfolio-cta">{card.cta} {ctaMark}</span> : null}
            </>
          );

          if (card.href) {
            return (
              <a className="patent-portfolio-card" href={card.href} key={card.id} target={isExternal ? '_blank' : '_self'} rel={isExternal ? 'noreferrer' : undefined}>
                {content}
              </a>
            );
          }

          return (
            <article className="patent-portfolio-card" key={card.id}>
              {content}
            </article>
          );
        })}
      </div>
    </section>
  );
}
