import type { CSSProperties } from 'react';

import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';
import { PremiumPreviewFrame } from '../premium/PremiumPreviewFrame';

const patentNumber = '10-2026-0020536';

const engineFlow = [
  '선별 IP 후보군',
  'IPC/CPC 인식',
  '동적 품질 점수 Qn',
  '생성·검증 루프',
  '그래프 회피 설계',
  '보안·승인 절차',
  '출원 문서 구조',
];

const processPanels = [
  {
    label: 'FIELD CONTROL',
    title: '기술분야 인식',
    body: '후보군의 기술 키워드를 IPC/CPC 관점으로 분류하고, 분야별 심사 기준에 맞는 가중치를 적용합니다.',
  },
  {
    label: 'QUALITY LOOP',
    title: '품질 평가와 보정',
    body: '선행기술 거리와 법적 기재요건 충족도를 결합한 Qn 점수로 명세서 객체를 반복 보정합니다.',
  },
  {
    label: 'CLAIM CONTROL',
    title: '회피 설계와 승인',
    body: '청구항 구성요소를 그래프 구조로 검토하고, 보안 처리와 최종 승인 절차를 통해 출원 문서 구조로 수렴시킵니다.',
  },
];

const qualitySignals = ['기술분야별 가중치', '선행기술 거리', '법적 기재요건', '재귀적 수렴'];

const coreModules = [
  {
    label: '01',
    title: '기술분야 인식부',
    body: '후보군의 기술 키워드를 분석해 IPC/CPC 기술분야와 심사 관점을 식별합니다.',
    tone: 'cyan',
  },
  {
    label: '02',
    title: '품질 점수 산출부',
    body: '선행기술 거리와 법적 기재요건 충족도를 결합해 Qn 품질 점수를 계산합니다.',
    tone: 'blue',
  },
  {
    label: '03',
    title: '생성·검증 이중 루프',
    body: '생성 모듈과 검증 모듈이 명세서 객체를 반복 보정합니다.',
    tone: 'violet',
  },
  {
    label: '04',
    title: '그래프 회피 설계부',
    body: '청구항 구성요소를 그래프 구조로 치환해 선행기술과의 위상 차이를 봅니다.',
    tone: 'gold',
  },
  {
    label: '05',
    title: '보안·승인 모듈',
    body: '민감 정보를 익명화하고 최종 승인 절차를 분리합니다.',
    tone: 'orange',
  },
  {
    label: '06',
    title: '전역 일관성 관리자',
    body: '전역 심볼 테이블과 분산 캐시로 용어·도면부호의 흔들림을 줄입니다.',
    tone: 'red',
  },
];

export function SpecificationPlatformConceptPage() {
  return (
    <div className='page-shell platform-concept-page' id='top'>
      <Header />
      <main>
        <section className='section platform-concept-hero'>
          <div className='platform-concept-hero-actions'>
            <a className='premium-ip-back-link' href='/'>
              ← 홈으로 돌아가기
            </a>
            <a className='platform-hero-platform-link' href='/premium/platform-demo'>
              플랫폼으로 연결하기
              <span aria-hidden='true'>→</span>
            </a>
          </div>
          <div className='platform-concept-hero-grid'>
            <div>
              <p className='eyebrow'>Specification Automation Platform</p>
              <h1>특허 명세서 자동 생성 플랫폼</h1>
              <p className='platform-concept-lead'>선별된 IP 후보군을 기술분야별 법적 구조에 맞춰 명세서 초안과 청구항 방향으로 전환하는 설계 개념입니다.</p>
            </div>
            <aside className='platform-patent-stamp' aria-label='특허 출원번호'>
              <span>FILED PATENT BASIS</span>
              <strong>출원번호</strong>
              <em>{patentNumber}</em>
            </aside>
          </div>
        </section>

        <section className='section platform-concept-premium-shell' aria-label='플랫폼 설계 개념'>
          <PremiumPreviewFrame previewKey='specificationPlatform'>
            <section className='platform-concept-section platform-process-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Architecture Flow</p>
                <h2>명세서 자동화 프로세스 보드</h2>
                <p>기술분야 인식, 품질평가, 회피설계, 승인절차가 하나의 흐름으로 결합되어 출원 문서 구조로 수렴합니다.</p>
              </div>

              <div className='platform-process-board' aria-label='특허 명세서 자동 생성 플랫폼 프로세스'>
                <div className='platform-process-grid' aria-hidden='true' />
                <div className='platform-process-rail' aria-hidden='true' />
                <div className='platform-process-flow'>
                  {engineFlow.map((item, index) => (
                    <div
                      className={`platform-process-node${index === 0 || index === engineFlow.length - 1 ? ' is-terminal' : ''}`}
                      key={item}
                      style={{ '--flow-index': index } as CSSProperties}
                    >
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <strong>{item}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className='platform-process-panels' aria-label='프로세스 해설'>
                {processPanels.map((panel) => (
                  <article className='platform-process-panel' key={panel.title}>
                    <span>{panel.label}</span>
                    <h3>{panel.title}</h3>
                    <p>{panel.body}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className='platform-concept-section platform-score-section'>
              <div className='platform-score-board'>
                <div className='platform-score-formula'>
                  <span>QUALITY SCORE</span>
                  <strong>Qn = α·(1 - Sim) + β·Comp</strong>
                  <p>Sim은 선행기술과의 거리, Comp는 법적 기재요건 충족도, α·β는 기술분야와 출원 관할에 따라 조정되는 동적 가중치입니다.</p>
                </div>
                <div className='platform-score-grid'>
                  {qualitySignals.map((signal, index) => (
                    <em key={signal} style={{ '--signal-index': index } as CSSProperties}>
                      {signal}
                    </em>
                  ))}
                </div>
              </div>
            </section>

            <section className='platform-concept-section platform-module-system-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Core Module Matrix</p>
                <h2>핵심 모듈 매트릭스</h2>
                <p>각 모듈의 신호가 순차적으로 켜지며 기술분야 인식부터 출원 문서 구조화까지 이어지는 처리 흐름을 이룹니다.</p>
              </div>

              <div className='platform-module-matrix' aria-label='핵심 모듈 매트릭스'>
                <div className='platform-module-bus' aria-hidden='true'>
                  <span>SPECIFICATION CONTROL BUS</span>
                </div>
                <div className='platform-module-grid'>
                  {coreModules.map((module, index) => (
                    <article
                      className={`platform-module-card platform-module-card-${module.tone}`}
                      key={module.title}
                      style={{ '--module-index': index } as CSSProperties}
                    >
                      <i aria-hidden='true' />
                      <span>{module.label}</span>
                      <h3>{module.title}</h3>
                      <p>{module.body}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className='platform-concept-section platform-concept-cta'>
              <div>
                <p className='eyebrow'>Platform Access</p>
                <h2>플랫폼으로 연결</h2>
                <p>위 설계 구조는 실제 플랫폼 흐름과 직접 연결됩니다.</p>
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
