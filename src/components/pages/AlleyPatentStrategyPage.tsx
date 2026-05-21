import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';
import { PremiumPreviewFrame } from '../premium/PremiumPreviewFrame';

const strategyNavItems = [
  { number: '01', label: '해외 특허 대량 분석', href: '#global-patent-map' },
  { number: '02', label: 'KIPRIS 국내 공백 검증', href: '#domestic-gap-map' },
  { number: '03', label: 'AI 기술골목 시뮬레이션', href: '#ai-claim-structure' },
  { number: '04', label: '출원·평가·라이선싱 실행', href: '#platform-bridge' },
];

const globalAnalysisSteps = [
  ['USPTO', '미국 특허 분석', '미국 특허상표청 DB에서 선도 기업의 등록특허, 독립항, 인용 관계를 추적합니다.'],
  ['EPO', '유럽 특허 분석', 'Espacenet/EPO 자료로 유럽권 기술 흐름과 표준화 가능성이 높은 구현 방식을 확인합니다.'],
  ['CNIPA', '중국 특허 분석', '중국 특허청 자료로 대량 출원 영역과 빠르게 상용화되는 응용 기술을 포착합니다.'],
  ['GLOBAL', 'Google Patents·The Lens', '글로벌 공개특허를 통합 검색하고 국가별 출원 밀도와 피인용 흐름을 비교합니다.'],
  ['REPORT', 'AI 분석 리포트', '초록, 대표청구항, 도면, 실시예를 AI에 넣고 기술문제·해결수단·미해결 지점을 정리합니다.'],
];

const gapMatrix = [
  ['해외 공개·등록 있음', '국내 동일 권리 없음', '국내 진입 후보', '해외에 공개된 기술 자체는 그대로 출원할 수 없지만, 국내에서 아직 권리화되지 않은 응용·결합·제어 방식은 후보가 됩니다.'],
  ['KIPRIS 유사특허 있음', '세부 구현 공백 있음', '회피 설계 후보', '국내 유사특허의 청구항 경계를 확인하고, 그 밖의 사용 환경·구성 조합·데이터 처리 흐름을 찾습니다.'],
  ['정부 AX 추진 분야', '예산·로드맵 존재', '4년 내 수요 후보', '정부와 산업이 반드시 진입할 가능성이 높은 분야를 우선순위로 올립니다.'],
  ['기술평가 가능성', '기업 도입 필요성', '라이선싱 후보', '출원 후 기술평가서, 기술거래 장터, 기업 제안, 홍보 콘텐츠로 연결 가능한지 검토합니다.'],
];

const aiPipeline = [
  ['분야 선정', 'AI·AX 추진 분야, 정부 로드맵, 예산 배정, 산업 전환 수요를 입력값으로 삼습니다.'],
  ['해외 특허 리포트', '미국·유럽·중국·글로벌 특허를 대량 분석해 선도 기술과 반복되는 청구항 구조를 요약합니다.'],
  ['국내 공백 대조', 'KIPRIS 검색 결과와 해외 특허 리포트를 비교해 국내 미권리화 지점을 표시합니다.'],
  ['4년 진입 시뮬레이션', '국내 AX 진행 상황, 기업 수요, 제도·예산 흐름을 반영해 반드시 들어갈 기술골목을 예측합니다.'],
  ['출원 후보 구조화', 'AI가 차별점, 신규성 가능 지점, 독립항 방향, 명세서 초안 입력값을 정리합니다.'],
];

const platformCards = [
  ['명세서 자동생성', 'AI가 도출한 기술골목 후보를 발명개요, 기술문제, 해결수단, 효과, 청구항 방향으로 변환합니다.'],
  ['특허 출원', '출원 가능한 형태로 정리한 뒤 변리사 검토 또는 직접 출원 절차로 연결합니다.'],
  ['기술평가', '출원 후 기술평가서 또는 사업성 평가 자료를 확보해 기업 제안의 공식 언어를 만듭니다.'],
  ['라이선싱 실행', '기술거래 장터, 필요한 기업 접근, 전자책 출간, 홍보영상 제작으로 매각·이전·라이선싱을 추진합니다.'],
];

export function AlleyPatentStrategyPage() {
  return (
    <div className='page-shell premium-ip-page' id='top'>
      <Header />
      <main>
        <section className='section premium-ip-hero alley-strategy-hero'>
          <a className='premium-ip-back-link' href='/'>
            ← 홈으로 돌아가기
          </a>
          <p className='eyebrow'>Alley Patent Strategy</p>
          <h1>미래 골목특허 공략</h1>
          <p className='premium-ip-lead'>
            해외 특허 DB에서 앞선 기술을 대량 분석하고, 국내 KIPRIS에서 아직 권리화되지 않은 공백을 확인한 뒤, 국내 AX 추진 상황·정부 로드맵·예산 흐름을 반영해 향후 4년 안에 진입할 기술골목을 AI로 예측하는 캔히로직의 핵심 특허 탐색 전략입니다.
          </p>
          <div className='alley-anchor-grid' aria-label='골목특허 전략 이동 메뉴'>
            {strategyNavItems.map((item) => (
              <a href={item.href} key={item.number}>
                <strong>{item.number}</strong>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </section>

        <section className='section' aria-labelledby='alley-strategy-title'>
          <PremiumPreviewFrame previewKey='alleyPatentStrategy'>
            <div className='alley-master-logic' id='alley-strategy-title'>
              <p className='eyebrow'>Core Logic</p>
              <h2>해외 공개기술과 국내 권리화 공백 사이의 틈을 찾는다</h2>
              <p>
                해외에 공개되었거나 등록된 기술은 그대로 국내 특허로 가져올 수 없습니다. 핵심은 그 기술 자체가 아니라, 해외 기술 흐름과 국내 권리화 상태 사이에 남아 있는 응용 방식, 결합 구조, 제어 로직, 사용 환경의 틈을 찾는 것입니다. 캔히로직은 이 틈을 기술골목으로 보고, AI 분석을 통해 출원 가능한 후보로 구조화합니다.
              </p>
              <div className='alley-logic-flow' aria-label='캔히로직 골목특허 탐색 흐름'>
                {['AX 분야 선정', '해외 특허 대량 분석', 'KIPRIS 국내 검증', '권리화 공백 추출', '4년 진입 시뮬레이션', '명세서 자동생성', '특허출원', '기술평가·라이선싱'].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <section className='alley-deep-section' id='global-patent-map'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>01 Global Patent Intelligence</p>
                <h2>해외 특허 대량 분석: 선진 기술의 권리 지형을 먼저 읽는다</h2>
                <p>
                  미국 USPTO, 유럽 EPO/Espacenet, 중국 CNIPA, Google Patents, The Lens 같은 해외 특허 DB에서 선도 기술을 수집합니다. AI는 제목과 초록만 보는 것이 아니라 독립항, 종속항, 실시예, 도면 설명, 인용 관계를 함께 읽고 기술문제와 해결수단을 리포트로 정리합니다.
                </p>
              </div>
              <div className='alley-insight-grid five-cards'>
                {globalAnalysisSteps.map(([number, title, description]) => (
                  <article className='alley-insight-card' key={number}>
                    <span>{number}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
              <div className='alley-diagram-panel'>
                <div>
                  <p className='eyebrow'>Analysis Target</p>
                  <h3>AI 리포트는 청구항의 경계와 빈 공간을 함께 읽는다</h3>
                  <p>
                    해외 특허 분석의 목적은 이미 공개된 기술을 베끼는 것이 아닙니다. 어떤 기술문제가 반복되는지, 선도 기업들이 어디까지 청구항을 잡았는지, 어떤 사용 환경과 세부 구현이 비어 있는지를 찾는 것입니다.
                  </p>
                </div>
                <div className='alley-mini-map' aria-label='해외 특허 분석 대상'>
                  <span className='occupied'>독립항 범위</span>
                  <span className='bridge'>인용 관계</span>
                  <span className='open'>미해결 실시예</span>
                  <span className='target'>국내 응용 틈새</span>
                </div>
              </div>
            </section>

            <section className='alley-deep-section' id='domestic-gap-map'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>02 KIPRIS Gap Check</p>
                <h2>국내 KIPRIS 검증: 같은 기술이 이미 국내 권리화됐는지 확인한다</h2>
                <p>
                  해외에서 유망해 보이는 기술도 국내에 이미 동일하거나 유사한 청구항으로 등록되어 있으면 피해야 합니다. KIPRIS에서 동일 키워드, 동의어, IPC, 출원인, 기술효과를 기준으로 국내 공개·등록 특허를 대조하고, 아직 비어 있는 응용·결합·제어 방식을 찾습니다.
                </p>
              </div>
              <div className='alley-matrix-grid'>
                {gapMatrix.map(([left, right, title, description]) => (
                  <article className='alley-matrix-card' key={title}>
                    <div>
                      <span>{left}</span>
                      <span>{right}</span>
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
              <div className='alley-check-panel'>
                <h3>KIPRIS 공백 검증 체크리스트</h3>
                <ul className='check-list compact'>
                  <li>해외 특허의 핵심 청구항과 국내 검색 결과의 청구항이 겹치는가</li>
                  <li>국내에는 유사기술만 있고 특정 적용 분야나 제어 로직이 비어 있는가</li>
                  <li>동일 기술이 아니라 새로운 결합·응용·사용 환경으로 차별화 가능한가</li>
                  <li>국내 AX 추진 분야에서 향후 4년 안에 실제 도입 수요가 생길 가능성이 있는가</li>
                  <li>출원 후 기술평가와 기업 제안 자료로 설명 가능한 구조인가</li>
                </ul>
              </div>
            </section>

            <section className='alley-deep-section' id='ai-claim-structure'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>03 AI Alley Simulation</p>
                <h2>AI 기술골목 시뮬레이션: 향후 4년 안에 들어갈 길목을 예측한다</h2>
                <p>
                  캔히로직의 핵심은 단순히 비어 있는 곳을 찾는 데서 끝나지 않습니다. 국내 AI·AX 추진 상황, 정부 계획, 예산 배정, 산업별 디지털 전환 압력, 기업 도입 가능성을 함께 넣고, AI에게 향후 4년 안에 반드시 진입할 만한 기술골목을 시뮬레이션하게 합니다.
                </p>
              </div>
              <div className='alley-pipeline'>
                {aiPipeline.map(([title, description], index) => (
                  <article key={title}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
              <div className='alley-prompt-panel'>
                <div>
                  <p className='eyebrow'>Simulation Question</p>
                  <h3>AI에게 묻는 질문은 “무엇이 새롭나”가 아니라 “어디로 반드시 들어가나”이다</h3>
                  <p>
                    신규성만 보는 질문은 약합니다. 강한 질문은 “해외에서는 이미 진행되지만 국내 권리화가 약하고, 정부와 산업이 앞으로 들어갈 수밖에 없는 기술골목은 어디인가”입니다. 그 답을 청구항 방향과 명세서 초안으로 바꿔야 합니다.
                  </p>
                </div>
                <div className='alley-prompt-stack'>
                  <span>정책·예산 입력</span>
                  <span>해외특허 리포트</span>
                  <span>KIPRIS 공백</span>
                  <span>4년 진입 예측</span>
                </div>
              </div>
            </section>

            <section className='alley-deep-section' id='platform-bridge'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>04 Application & Licensing</p>
                <h2>출원·기술평가·라이선싱: 기술골목을 IP 수익화 단계로 보낸다</h2>
                <p>
                  AI가 찾은 기술골목은 최종적으로 명세서 초안으로 작성되어 특허출원으로 이어집니다. 출원 후에는 기술평가서를 확보하고, 기술이 필요한 기업, 국가 기술거래 장터, 전자책 출간, 홍보영상 제작 등을 통해 라이선싱·이전·매각 단계로 이동합니다.
                </p>
              </div>
              <div className='platform-bridge-grid'>
                {platformCards.map(([title, description]) => (
                  <article className='platform-bridge-card' key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
              <div className='alley-platform-map'>
                <span>AI 기술골목 예측</span>
                <span>명세서 초안</span>
                <span>특허출원</span>
                <span>기술평가서</span>
                <span>라이선싱·매각</span>
              </div>
            </section>
          </PremiumPreviewFrame>

          <div className='alley-platform-cta' aria-label='특허 자동화 플랫폼 시연 연결'>
            <div>
              <p className='eyebrow'>Execution Platform</p>
              <h2>기술골목 예측 결과는 특허 자동화 플랫폼에서 명세서로 바뀝니다</h2>
              <p>
                이 페이지는 해외 특허 분석, 국내 KIPRIS 공백 검증, AI 기반 4년 진입 예측을 설명하는 전략 엔진입니다. 최종 실행은 특허 자동화 플랫폼에서 명세서 초안과 출원 자료로 연결됩니다.
              </p>
            </div>
            <a href='/premium/platform-demo'>특허 자동화 플랫폼 시연 보기</a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
