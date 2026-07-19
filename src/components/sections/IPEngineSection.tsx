const ipEngineCards = [
  {
    label: 'IP STRATEGY FRAMEWORK',
    badge: 'PUBLIC STRATEGY',
    badgeTone: 'public',
    title: '7단계 골목특허 수익화 방안',
    description:
      'IP 후보 발굴, 선행흐름 분석, 국내 공백 검증, 출원, 콘텐츠화, 기술이전·라이선싱까지 이어지는 캔히로직의 공개 전략 체계입니다.',
    href: '/premium/alley-patent-strategy',
    cta: '전략 체계 보기',
    variant: 'strategy',
  },
  {
    label: 'PREMIUM IP ARCHIVE',
    badge: 'PREMIUM ACCESS',
    badgeTone: 'premium',
    title: '현재 보유 IP와 향후 골목특허 예상 지형',
    description:
      '확보한 출원자산과 글로벌 특허망·국내 권리화 공백·정책자금·기업 추진 신호를 교차한 다음 IP 후보 지형을 보여주는 프리미엄 아카이브입니다.',
    href: '/premium/ip-portfolio',
    cta: 'IP 아카이브 보기',
    variant: 'archive',
  },
  {
    label: 'SPECIFICATION AUTOMATION PLATFORM',
    badge: 'PREMIUM ACCESS',
    badgeTone: 'premium',
    title: '특허 명세서 자동 생성 플랫폼',
    description:
      '엄격하게 선별된 IP 후보군을 기술분야 인식, 선행기술 검증, 법적 기재요건 평가, 회피 설계, 승인 절차를 거쳐 명세서 초안과 청구항 방향으로 구조화하는 플랫폼입니다.',
    href: '/premium/specification-platform-concept',
    cta: '플랫폼 설계 개념 보기',
    variant: 'platform',
    patentNumber: '10-2026-0020536',
  },
];

export function IPEngineSection() {
  return (
    <section className='section ip-engine-section' id='ip-engine-core' aria-labelledby='ip-engine-title'>
      <div className='section-heading ip-engine-heading'>
        <p className='eyebrow'>KenheeLogic IP Core</p>
        <h2 id='ip-engine-title'>특허 자동화에서 IP 수익화까지</h2>
        <p>공개 전략으로 IP 수익화 방향을 제시하고, 프리미엄 아카이브로 출원자산과 후보 지형을 보여주며, 명세서 자동화 플랫폼으로 선별된 IP 후보군을 출원 문서로 전환합니다.</p>
      </div>

      <div className='ip-engine-card-grid' aria-label='캔히로직 IP 핵심 구조'>
        {ipEngineCards.map((card) => (
          <article className={`ip-engine-card ip-engine-card-${card.variant}`} key={card.title}>
            <div className='ip-engine-card-topline'>
              <span>{card.label}</span>
              <em className={`ip-engine-access-badge ip-engine-access-badge-${card.badgeTone}`}>{card.badge}</em>
            </div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>

            {card.patentNumber ? (
              <div className='ip-engine-patent-badge' aria-label={`출원번호 ${card.patentNumber}`}>
                <span>출원번호</span>
                <strong>{card.patentNumber}</strong>
              </div>
            ) : null}

            <div className='ip-engine-card-actions'>
              <a className='ip-engine-card-link' href={card.href}>
                {card.cta}
                <span aria-hidden='true'>→</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <aside className='strategic-lab-entry' aria-labelledby='strategic-lab-entry-title'>
        <div className='strategic-lab-entry-copy'>
          <p className='strategic-lab-entry-kicker'>KENHEELOGIC STRATEGIC IP INSTITUTE</p>
          <h3 id='strategic-lab-entry-title'>차이콥 전략 IP연구소</h3>
          <p>
            캔히로직의 IP 전략 체계와 미래 사업 방향을 연구하는 캔히로직 산하 디지털 전략 IP 연구조직입니다.
          </p>
          <a href='https://tchaikop-strategic-ip-lab.tchaikop.chatgpt.site'>
            차이콥 전략 IP연구소 방문하기
            <span aria-hidden='true'>→</span>
          </a>
        </div>
        <div className='strategic-lab-entry-visual' aria-hidden='true'>
          <img src='https://tchaikop-strategic-ip-lab.tchaikop.chatgpt.site/assets/lab-building.png' alt='' />
          <span>RESEARCH · STRATEGY · COMMERCIALIZATION</span>
        </div>
      </aside>
    </section>
  );
}
