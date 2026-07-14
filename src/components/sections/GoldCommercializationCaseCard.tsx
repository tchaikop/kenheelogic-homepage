const goldCasePath = '/cases/gold-ip-commercialization';

export function GoldCommercializationCaseCard() {
  return (
    <article className="gold-case-card" aria-label="캔히로직 첫 사업화 사례">
      <span className="gold-case-card__eyebrow">첫 사업화 사례</span>
      <div className="gold-case-card__body">
        <div className="gold-case-card__copy">
          <h3>가짜금 감별 기술 사업화</h3>
          <p>현재 “모두의 창업” 서울 권역 CNT Tech 배정 기업 중 1위</p>
          <span>아이디어 심사 기준 · 캔히로직 특허 기반 공개 사업화 사례</span>
        </div>
        <div className="gold-case-card__patents" aria-label="가짜금 감별 관련 특허출원">
          <em>
            <strong>선행특허</strong>
            <span>휴대용 금 순도 판별 장치</span>
          </em>
          <em>
            <strong>신규특허</strong>
            <span>비정형 금거래품 현장형 1차 감별 시스템</span>
          </em>
        </div>
        <div className="gold-case-card__numbers" aria-label="특허출원번호">
          <b>특허출원 10-2026-0017475</b>
          <b>특허출원 10-2026-0117897</b>
        </div>
        <a className="gold-case-card__cta" href={goldCasePath} aria-label="가짜금 감별 기술 사업화 플랫폼 보기">
          플랫폼 보기 →
        </a>
      </div>
    </article>
  );
}
