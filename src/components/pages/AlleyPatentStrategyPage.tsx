import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';
import { PremiumPreviewFrame } from '../premium/PremiumPreviewFrame';

const strategyNavItems = [
  { number: '01', label: '해외 등록특허 분석', href: '#global-patent-map' },
  { number: '02', label: '국내 권리화 공백 탐색', href: '#domestic-gap-map' },
  { number: '03', label: 'AI 기반 출원 후보 구조화', href: '#ai-claim-structure' },
  { number: '04', label: '특허 자동화 플랫폼 연결', href: '#platform-bridge' },
];

const globalAnalysisSteps = [
  ['01', '기술 숲 지정', 'IPC·키워드·제품군 기준으로 먼저 분석할 특허 숲을 정합니다.'],
  ['02', '주요 플레이어 추출', '대기업·연구소·스타트업이 어느 하위 기술에 집중하는지 확인합니다.'],
  ['03', '청구항 반복 패턴', '반복되는 독립항 구조와 해결수단을 읽어 권리화 문법을 파악합니다.'],
  ['04', '인용 관계 확인', '많이 인용되는 특허 주변의 빈 영역을 찾아 미래 길목 후보를 좁힙니다.'],
  ['05', '시장 적용성 검토', '기술이 실제 제품·서비스·운영 과정에서 반드시 통과하는 지점인지 봅니다.'],
];

const gapMatrix = [
  ['해외 권리화 높음', '국내 권리화 낮음', '우선 탐색 구역', '선진국에서 검증된 기술이 국내에서 아직 좁게만 권리화된 영역입니다.'],
  ['기술 성숙도 중간', '시장 적용성 높음', '골목특허 후보', '원천기술은 아니지만 생활·산업 현장의 세부 구현으로 확장 가능한 영역입니다.'],
  ['대기업 집중 낮음', '사용자 불편 높음', '개인 발명가 진입 구역', '거대 특허 전쟁의 중심은 아니지만 현장 수요가 반복되는 영역입니다.'],
  ['표준화 가능성 있음', '응용 방식 다양함', '포트폴리오 확장 구역', '하나의 핵심 원리에서 여러 실시예와 분할출원이 가능한 영역입니다.'],
];

const aiPipeline = [
  ['아이디어 입력', '불편함·기술 문제·사용 환경을 자연어로 입력합니다.'],
  ['기술문제 분해', '기존 방식의 한계, 해결해야 할 병목, 사용자 요구를 분리합니다.'],
  ['해결수단 구조화', '구성요소, 제어 흐름, 데이터 처리, 장치 결합 관계로 나눕니다.'],
  ['청구항 방향 도출', '독립항은 넓게, 종속항은 실시예별로 계층화합니다.'],
  ['명세서 초안 연결', '발명의 효과, 상세한 설명, 실시예, 도면 흐름으로 전환합니다.'],
];

const platformCards = [
  ['발명개요 입력', '비전공자의 자연어 아이디어를 기술문제·해결수단 후보로 변환합니다.'],
  ['기술분야 인식', '입력 아이디어의 산업군, IPC 후보, 선행기술 탐색 방향을 자동 분류합니다.'],
  ['권리 구조 설계', '청구항 방향, 실시예, 회피설계 가능성을 함께 점검합니다.'],
  ['명세서 초안 생성', '초안 생성 모듈로 연결해 출원 검토 가능한 문서 구조를 만듭니다.'],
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
            전자책으로 축적한 지식과 아이디어를 특허 후보로 전환하고, 해외 등록특허 분석과 국내 권리화 공백 탐색을 거쳐 AI 기반 출원 구조로 연결하는 캔히로직의 핵심 IP-R&D 전략 페이지입니다.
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
              <h2>출판 콘텐츠에서 IP 수익화 엔진으로</h2>
              <p>
                캔히로직의 전자책 출간은 단순한 책 판매가 아닙니다. 책은 기술 흐름, 사회 문제, 생활 속 불편함, 산업 변화의 언어를 축적하는 지식 창고입니다. 골목특허 전략은 이 지식 창고에서 특허 후보를 발굴하고, AI로 권리 구조를 정리하며, 최종적으로 특허 자동화 플랫폼에서 명세서 초안으로 연결하는 사업 엔진입니다.
              </p>
              <div className='alley-logic-flow' aria-label='캔히로직 IP 수익화 흐름'>
                {['전자책 지식 축적', '골목특허 후보 발굴', '특허망 분석', '권리화 공백 탐색', 'AI 구조화', '명세서 자동화', '출원 자산화', '라이선싱·매각'].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <section className='alley-deep-section' id='global-patent-map'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>01 Global Patent Map</p>
                <h2>해외 등록특허 분석: 먼저 특허 숲의 지도를 그린다</h2>
                <p>
                  골목특허는 무에서 유를 만드는 방식이 아닙니다. 이미 선진국과 글로벌 기업이 만든 특허 숲을 읽고, 그 안에서 반복되는 기술문제와 아직 비어 있는 응용 지점을 찾는 방식입니다.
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
                  <p className='eyebrow'>Patent Forest Reading</p>
                  <h3>나무가 아니라 숲을 보는 분석</h3>
                  <p>
                    선행기술 검색은 내 아이디어와 비슷한 특허가 있는지 확인하는 작업입니다. 반면 특허망 분석은 특정 기술 분야 전체에서 누가 어디를 차지했고, 어느 길목이 아직 비어 있는지를 읽는 전략 작업입니다.
                  </p>
                </div>
                <div className='alley-mini-map' aria-label='특허망 분석 미니맵'>
                  <span className='occupied'>대기업 밀집 구역</span>
                  <span className='bridge'>인용 관계</span>
                  <span className='open'>응용 공백</span>
                  <span className='target'>골목특허 후보</span>
                </div>
              </div>
            </section>

            <section className='alley-deep-section' id='domestic-gap-map'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>02 Domestic Gap Map</p>
                <h2>국내 권리화 공백 탐색: 기술이 아니라 비어 있는 권리를 찾는다</h2>
                <p>
                  해외에는 이미 존재하고 시장에서도 검증되었지만, 국내에서는 아직 충분히 권리화되지 않은 세부 구현·사용 환경·생활형 응용 영역이 있습니다. 캔히로직은 이 지점을 골목특허의 우선 사냥터로 봅니다.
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
                <h3>골목특허 후보 판단 체크리스트</h3>
                <ul className='check-list compact'>
                  <li>해외 등록특허 또는 기술문헌에서 반복되는 문제인가</li>
                  <li>국내에서는 동일 문제에 대한 권리화 밀도가 낮은가</li>
                  <li>생활·산업 현장에서 작지만 반복되는 불편함을 해결하는가</li>
                  <li>청구항을 너무 좁히지 않고 원리 중심으로 잡을 수 있는가</li>
                  <li>명세서 초안과 콘텐츠 설명으로 동시에 전환 가능한가</li>
                </ul>
              </div>
            </section>

            <section className='alley-deep-section' id='ai-claim-structure'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>03 AI Claim Structure</p>
                <h2>AI 기반 출원 후보 구조화: 공백을 권리 언어로 바꾼다</h2>
                <p>
                  공백을 찾는 것만으로는 권리가 생기지 않습니다. 발명의 핵심을 기술문제, 해결수단, 효과, 청구항 방향, 명세서 초안으로 구조화해야 합니다. 이 전환 과정에서 AI는 검색기가 아니라 전략 파트너가 됩니다.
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
                  <p className='eyebrow'>Question Design</p>
                  <h3>넓게 묻고, 좁혀서 권리화한다</h3>
                  <p>
                    먼저 “이 분야의 유망한 특허 기회는 무엇인가”를 묻고, 다음에는 “내 아이디어가 들어갈 공백은 어디인가”로 좁힙니다. 마지막에는 “그 공백을 겨냥한 독립항과 종속항 구조는 어떻게 잡을 것인가”로 연결합니다.
                  </p>
                </div>
                <div className='alley-prompt-stack'>
                  <span>기회 질문</span>
                  <span>공백 질문</span>
                  <span>청구항 질문</span>
                  <span>명세서 질문</span>
                </div>
              </div>
            </section>

            <section className='alley-deep-section' id='platform-bridge'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>04 Platform Bridge</p>
                <h2>특허 자동화 플랫폼 연결: 전략을 실행 도구로 바꾼다</h2>
                <p>
                  골목특허 전략의 최종 목적은 설명이 아니라 실행입니다. 해외 특허망을 읽고, 국내 권리화 공백을 찾고, AI로 출원 후보를 구조화한 뒤, 캔히로직의 특허 자동화 플랫폼에서 명세서 초안과 사업화 자료로 연결합니다.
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
                <span>골목특허 후보</span>
                <span>권리 구조</span>
                <span>청구항 방향</span>
                <span>명세서 초안</span>
                <span>출원 자산</span>
              </div>
            </section>
          </PremiumPreviewFrame>

          <div className='alley-platform-cta' aria-label='특허 자동화 플랫폼 시연 연결'>
            <div>
              <p className='eyebrow'>Execution Platform</p>
              <h2>골목특허 전략은 특허 자동화 플랫폼으로 연결됩니다</h2>
              <p>
                이 페이지는 캔히로직이 왜 전자책 출판에서 시작해 IP 수익화를 지향하는지 설명하는 핵심 전략 공간입니다. 최종 실행은 특허 자동화 플랫폼에서 이루어집니다.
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
