import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';
import { PremiumPreviewFrame } from '../premium/PremiumPreviewFrame';

const patentNumber = '10-2026-0020536';

const platformFlow = [
  '선별된 IP 후보군',
  'IPC/CPC 기술분야 인식',
  '동적 가중치 파라미터',
  '선행기술 유사도 검증',
  '법적 기재요건 평가',
  '재귀적 보정 루프',
  '그래프 기반 회피 설계',
  '보안·사용자 승인',
  '명세서 초안·청구항 방향',
];

const coreModules = [
  {
    label: '01',
    title: '기술분야 인식부',
    body: '입력된 후보군의 기술 키워드를 분석해 IPC/CPC 기술분야를 식별하고, 분야별 심사 관점에 맞는 제어 기준을 설정합니다.',
  },
  {
    label: '02',
    title: '품질 점수 산출부',
    body: '선행기술과의 유사도 거리와 법적 기재요건 충족도를 결합해 명세서 품질 점수 Qn을 계산합니다.',
  },
  {
    label: '03',
    title: '생성·검증 이중 루프',
    body: '제1 생성 모듈과 제2 검증 모듈이 명세서 객체를 반복 보정하며 수렴 임계치까지 완성도를 높입니다.',
  },
  {
    label: '04',
    title: '그래프 기반 회피 설계',
    body: '청구항 구성요소를 노드와 에지 구조로 변환하고 선행기술과의 위상 차이를 분석해 회피 설계 방향을 도출합니다.',
  },
  {
    label: '05',
    title: '보안·승인 모듈',
    body: '민감 정보를 익명화하고 최종 단계에서 사용자 승인 신호를 받아 인간의 발명 기여와 최종 확정 절차를 분리합니다.',
  },
  {
    label: '06',
    title: '전역 일관성 관리자',
    body: '전역 심볼 테이블과 분산 캐시 구조를 통해 섹션별 병렬 처리 중에도 용어와 도면부호의 일관성을 유지합니다.',
  },
];

export function SpecificationPlatformConceptPage() {
  return (
    <div className='page-shell platform-concept-page' id='top'>
      <Header />
      <main>
        <section className='section platform-concept-hero'>
          <a className='premium-ip-back-link' href='/'>
            ← 홈으로 돌아가기
          </a>
          <div className='platform-concept-hero-grid'>
            <div>
              <p className='eyebrow'>Specification Automation Platform</p>
              <h1>특허 명세서 자동 생성 플랫폼</h1>
              <p className='platform-concept-lead'>엄격하게 선별된 IP 후보군을 기술분야별 법적 구조에 맞춰 명세서 초안과 청구항 방향으로 전환하는 프리미엄 설계 개념입니다.</p>
            </div>
            <aside className='platform-patent-stamp' aria-label='특허 출원번호'>
              <span>FILED PATENT BASIS</span>
              <strong>출원번호</strong>
              <em>{patentNumber}</em>
            </aside>
          </div>
        </section>

        <section className='section platform-concept-premium-shell' aria-label='프리미엄 플랫폼 설계 개념'>
          <aside className='platform-sticky-premium-stamp' aria-label='프리미엄 회원 전용 및 출원번호 안내'>
            <span>PREMIUM PLATFORM CONCEPT</span>
            <strong>프리미엄 회원 전용</strong>
            <em>출원번호 {patentNumber}</em>
          </aside>

          <PremiumPreviewFrame previewKey='specificationPlatform'>
            <section className='platform-concept-section platform-patent-origin'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Filed Patent Concept</p>
                <h2>출원된 특허 기반 설계 개념</h2>
                <p>이 페이지는 캔히로직이 추진하는 특허 명세서 자동 생성 플랫폼의 설계 원리를 출원특허의 핵심 구성에 맞춰 정리한 프리미엄 해설 공간입니다.</p>
              </div>
              <div className='platform-origin-board'>
                <div>
                  <span>APPLICATION NUMBER</span>
                  <strong>{patentNumber}</strong>
                </div>
                <p>기술 분야별 동적 가중치 제어, 다중 에이전트의 재귀적 보정, 선행기술 유사도와 법적 기재요건 평가, 그래프 기반 회피 설계, 보안·승인 루프를 하나의 명세서 생성 체계로 결합합니다.</p>
              </div>
            </section>

            <section className='platform-concept-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Automation Architecture</p>
                <h2>플랫폼 설계 개념</h2>
                <p>단순 문장 생성이 아니라, 선별된 IP 후보군을 기술분야·법적 요건·선행기술 거리·회피 설계 관점에서 반복 검증하는 구조입니다.</p>
              </div>
              <div className='platform-architecture-console' aria-label='특허 명세서 자동 생성 플랫폼 흐름'>
                {platformFlow.map((item, index) => (
                  <div className={`platform-architecture-node${index === 0 || index === platformFlow.length - 1 ? ' is-terminal' : ''}`} key={item}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{item}</strong>
                  </div>
                ))}
              </div>
            </section>

            <section className='platform-concept-section'>
              <div className='platform-score-board'>
                <div className='platform-score-formula'>
                  <span>QUALITY SCORE</span>
                  <strong>Qn = α·(1 - Sim) + β·Comp</strong>
                  <p>Sim은 선행기술과의 유사도 거리, Comp는 법적 기재요건 충족도, α·β는 기술분야와 출원 관할에 따라 조정되는 동적 가중치입니다.</p>
                </div>
                <div className='platform-score-grid'>
                  <em>기술분야별 가중치</em>
                  <em>선행기술 거리</em>
                  <em>법적 기재요건</em>
                  <em>재귀적 보정 수렴</em>
                </div>
              </div>
            </section>

            <section className='platform-concept-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Core Modules</p>
                <h2>핵심 모듈 구조</h2>
                <p>명세서 자동 생성은 생성 모듈 하나가 아니라, 기술분야 인식·검증·보정·회피 설계·보안·승인·일관성 관리가 결합된 복합 시스템입니다.</p>
              </div>
              <div className='platform-module-grid'>
                {coreModules.map((module) => (
                  <article className='platform-module-card' key={module.title}>
                    <span>{module.label}</span>
                    <h3>{module.title}</h3>
                    <p>{module.body}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className='platform-concept-section platform-concept-cta'>
              <div>
                <p className='eyebrow'>Premium Platform Access</p>
                <h2>설계 개념에서 실제 플랫폼으로</h2>
                <p>이 설계 개념은 프리미엄 회원 전용 플랫폼 시연과 연결됩니다. 실제 입력·분석·명세서 생성 화면은 별도 잠금 페이지에서 확인하도록 구성합니다.</p>
              </div>
              <a className='platform-concept-open-link' href='/premium/platform-demo'>
                플랫폼 열기
                <span aria-hidden='true'>→</span>
              </a>
            </section>
          </PremiumPreviewFrame>
        </section>
      </main>
      <Footer />
    </div>
  );
}
