import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

const strategyNavItems = [
  { number: '01', label: '글로벌 특허 레이더', href: '#global-patent-map' },
  { number: '02', label: 'KIPRIS 국내 공백 검증', href: '#domestic-gap-map' },
  { number: '03', label: 'AI 기술골목 시뮬레이션', href: '#ai-alley-simulation' },
  { number: '04', label: '명세서 자동생성·특허출원', href: '#application-engine' },
  { number: '05', label: '출원 직후 협상 준비', href: '#negotiation-ready' },
  { number: '06', label: '기술평가·기업접근', href: '#valuation-enterprise' },
  { number: '07', label: '콘텐츠 홍보·라이선싱', href: '#licensing-content' },
];

const globalAnalysisSteps = [
  ['USPTO', '미국 특허 분석', '미국 특허상표청 DB에서 선도 기업의 등록특허, 독립항, 인용 관계를 추적합니다.'],
  ['EPO', '유럽 특허 분석', 'Espacenet/EPO 자료로 유럽권 기술 흐름과 표준화 가능성이 높은 구현 방식을 확인합니다.'],
  ['CNIPA', '중국 특허 분석', '중국 특허청 자료로 대량 출원 영역과 빠르게 상용화되는 응용 기술을 포착합니다.'],
  ['GLOBAL', 'Google Patents·The Lens', '글로벌 공개특허를 통합 검색하고 국가별 출원 밀도와 피인용 흐름을 비교합니다.'],
  ['REPORT', 'AI 분석 리포트', '초록, 대표청구항, 도면, 실시예를 AI에 넣고 기술문제·해결수단·미해결 지점을 정리합니다.'],
];

const gapMatrix = [
  ['해외 공개·등록 있음', '국내 동일 권리 없음', '국내 진입 후보', '해외 공개기술 자체는 그대로 출원할 수 없지만, 국내에서 아직 권리화되지 않은 응용·결합·제어 방식은 후보가 됩니다.'],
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

const applicationCards = [
  ['발명개요', '기술골목 후보를 발명의 목적, 구성, 작동 흐름으로 정리합니다.'],
  ['기술문제', '기존 기술이 해결하지 못한 공백과 현장 문제를 명세서 언어로 바꿉니다.'],
  ['해결수단', '장치 구성, 데이터 처리, 제어 로직, 사용자 환경을 권리화 가능한 구조로 분해합니다.'],
  ['청구항 방향', '독립항은 넓게, 종속항은 실시예별로 계층화합니다.'],
];

const negotiationCards = [
  ['출원번호 확보', '출원일과 출원번호를 기준으로 특허 출원 중인 기술이라는 협상 근거를 만듭니다.'],
  ['기술요약서', '기업 담당자가 3분 안에 이해할 수 있는 문제·해결수단·적용 산업 요약을 만듭니다.'],
  ['타겟 기업 리스트', '기술을 필요로 할 기업군, 부서, 제품군, 협업 가능 파트를 정리합니다.'],
  ['최저 협상선', '매각, 이전, 라이선스별 바닥 가격과 협상 조건을 사전에 설정합니다.'],
];

const valuationCards = [
  ['기술가치평가서', '발명가의 주장을 기업 검토용 공식 언어로 바꾸는 평가 자료를 준비합니다.'],
  ['NTB·국가 플랫폼', '기술은행과 공공 기술거래 플랫폼에 등록해 기업이 보는 창구에 진입합니다.'],
  ['전문가 네트워크', '특허법인, 기술거래사, 평가기관을 조력자로 세워 협상 신뢰도를 높입니다.'],
  ['기업 담당자 접근', '무작정 이메일이 아니라 기술 수요가 있는 부서와 담당자를 좁혀 접근합니다.'],
];

const contentCards = [
  ['특허 연계 전자책', '특허기술의 문제, 배경, 활용 가능성을 전자책으로 설명하고 교보문고 등 외부 플랫폼과 연결합니다.'],
  ['홍보영상·유튜브', '기술 작동 원리와 시장 필요성을 짧은 영상으로 번역해 기업과 대중의 이해도를 높입니다.'],
  ['기술 소개자료', '기업 제안용 PDF, 상세페이지, 요약 리포트로 기술 도입 판단에 필요한 자료를 만듭니다.'],
  ['라이선싱 루트', '매각, 기술이전, 로열티, 공동사업화 중 기술과 상대 기업에 맞는 수익화 방식을 선택합니다.'],
];

const executionHubCards = [
  {
    label: 'Platform',
    title: '특허 자동화 플랫폼',
    description: '7단계 수익화 엔진에서 도출한 기술골목을 명세서 초안과 출원 자료로 바꾸는 실행 도구입니다.',
    href: '/premium/platform-demo',
    cta: '플랫폼 시연 보기',
    hint: '프리미엄 미리보기',
  },
  {
    label: 'Premium Asset',
    title: '출원 포트폴리오',
    description: '현재 정리된 특허출원 자산과 향후 골목특허 후보 지형을 확인하는 프리미엄 포트폴리오 공간입니다.',
    href: '/premium/ip-portfolio',
    cta: '출원 포트폴리오 보기',
    hint: '프리미엄 미리보기',
  },
  {
    label: 'Public Book',
    title: '특허연계 대표 도서',
    description: '출원 기술을 전자책 콘텐츠로 확장한 공개 대표 도서입니다. 실제 연결 대상은 대표 사례 기준으로 순차 교체될 수 있습니다.',
    href: 'https://ebook-product.kyobobook.co.kr/dig/epd/ebook/E000012697367',
    cta: '대표 도서 보기',
    hint: '교보문고 새 창',
    external: true,
  },
  {
    label: 'Public Video',
    title: '출원특허 홍보영상',
    description: '출원 기술의 핵심 개념과 활용 가능성을 짧은 영상으로 소개하는 공개 홍보영상입니다. 실제 연결 대상은 대표 사례 기준으로 갱신될 수 있습니다.',
    href: 'https://youtube.com/shorts/Ua_xEFxQvFE?si=t9QbYuQRLtqGJsI2',
    cta: '홍보영상 보기',
    hint: '유튜브 새 창',
    external: true,
  },
  {
    label: 'Membership',
    title: '프리미엄 멤버십',
    description: '보유 출원 내역, 프리미엄 오디오북, 기술 해설, 향후 IP 포트폴리오 업데이트를 단계적으로 열람하는 유료 멤버십입니다.',
    href: '/membership/checkout',
    cta: '멤버십 안내 보기',
    hint: '가입 안내 보기',
  },
  {
    label: 'Contact',
    title: '회사 문의',
    description: '협업·제휴·기술사업화 문의는 회사 이메일로 보내실 수 있습니다.',
    href: 'mailto:kenheelogic@gmail.com?subject=%EC%BA%94%ED%9E%88%EB%A1%9C%EC%A7%81%20%ED%98%91%EC%97%85%20%EB%AC%B8%EC%9D%98',
    cta: '회사 이메일로 문의',
    hint: '이메일 열기',
    external: true,
  },
];

export function AlleyPatentStrategyPage() {
  return (
    <div className='page-shell premium-ip-page' id='top'>
      <Header />
      <main>
        <section className='section premium-ip-hero alley-strategy-hero'>
          <BackToPreviousLink fallbackHref='/#ip-engine-core' className='premium-ip-back-link' />
          <p className='eyebrow'>Alley Patent Monetization Engine</p>
          <h1>7단계 골목특허 수익화 방안</h1>
          <p className='premium-ip-lead'>
            해외 특허망과 국내 권리화 공백 사이에서 AI가 향후 4년의 기술골목을 예측하고, 그 결과를 명세서 자동생성·특허출원·기술평가·기업접근·콘텐츠 홍보·라이선싱으로 연결하는 캔히로직의 핵심 IP 수익화 엔진입니다.
          </p>
          <div className='alley-anchor-grid seven-stage' aria-label='7단계 골목특허 수익화 이동 메뉴'>
            {strategyNavItems.map((item) => (
              <a href={item.href} key={item.number}>
                <strong>{item.number}</strong>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </section>

        <section className='section' aria-labelledby='alley-strategy-title'>
          <div className='alley-master-logic' id='alley-strategy-title'>
            <p className='eyebrow'>Core Logic</p>
            <h2>해외 공개기술과 국내 권리화 공백 사이의 틈을 수익화한다</h2>
            <p>
              해외에 공개되었거나 등록된 기술은 그대로 국내 특허로 가져올 수 없습니다. 핵심은 그 기술 자체가 아니라, 해외 기술 흐름과 국내 권리화 상태 사이에 남아 있는 응용 방식, 결합 구조, 제어 로직, 사용 환경의 틈을 찾는 것입니다. 캔히로직은 이 틈을 기술골목으로 보고, AI 분석을 통해 출원 가능한 후보와 수익화 경로로 구조화합니다.
            </p>
            <div className='alley-logic-flow' aria-label='캔히로직 7단계 골목특허 수익화 흐름'>
              {strategyNavItems.map((item) => (
                <span key={item.number}>{item.label}</span>
              ))}
            </div>
          </div>

          <section className='alley-deep-section' id='global-patent-map'>
            <div className='section-heading compact-heading'>
              <p className='eyebrow'>01 Global Patent Radar</p>
              <h2>글로벌 특허 레이더: 선진 기술의 권리 지형을 먼저 읽는다</h2>
              <p>
                USPTO, EPO/Espacenet, CNIPA, Google Patents, The Lens 같은 해외 특허 DB에서 선도 기술을 수집합니다. AI는 독립항, 종속항, 실시예, 도면 설명, 인용 관계를 함께 읽고 기술문제와 해결수단, 아직 비어 있는 응용 지점을 리포트로 정리합니다.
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
          </section>

          <section className='alley-deep-section' id='domestic-gap-map'>
            <div className='section-heading compact-heading'>
              <p className='eyebrow'>02 KIPRIS Gap Check</p>
              <h2>KIPRIS 국내 공백 검증: 같은 기술이 이미 국내 권리화됐는지 확인한다</h2>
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
          </section>

          <section className='alley-deep-section' id='ai-alley-simulation'>
            <div className='section-heading compact-heading'>
              <p className='eyebrow'>03 AI Alley Simulation</p>
              <h2>AI 기술골목 시뮬레이션: 향후 4년 안에 들어갈 길목을 예측한다</h2>
              <p>
                국내 AI·AX 추진 상황, 정부 계획, 예산 배정, 산업별 디지털 전환 압력, 기업 도입 가능성을 해외 특허 리포트와 KIPRIS 공백 검증 결과에 결합합니다. AI는 단순히 비어 있는 곳이 아니라 앞으로 반드시 채워질 가능성이 높은 기술골목을 예측합니다.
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
                <p className='eyebrow'>Strategic Question</p>
                <h3>무엇이 새롭나가 아니라, 어디로 반드시 들어가나를 묻는다</h3>
                <p>
                  강한 질문은 “해외에서는 이미 진행되지만 국내 권리화가 약하고, 정부와 산업이 앞으로 들어갈 수밖에 없는 기술골목은 어디인가”입니다. 그 답을 청구항 방향과 명세서 초안으로 바꿔야 합니다.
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

          <section className='alley-deep-section' id='application-engine'>
            <div className='section-heading compact-heading'>
              <p className='eyebrow'>04 Patent Drafting Engine</p>
              <h2>명세서 자동생성·특허출원: 기술골목을 권리 문서로 바꾼다</h2>
              <p>
                AI가 예측한 기술골목은 아이디어로 끝나면 가치가 없습니다. 발명개요, 기술문제, 해결수단, 효과, 독립항, 종속항, 실시예로 정리되어 특허출원 가능한 명세서 초안으로 바뀌어야 합니다.
              </p>
            </div>
            <div className='platform-bridge-grid'>
              {applicationCards.map(([title, description]) => (
                <article className='platform-bridge-card' key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
            <div className='alley-platform-map'>
              <span>기술골목 후보</span>
              <span>발명개요</span>
              <span>청구항 방향</span>
              <span>명세서 초안</span>
              <span>특허출원</span>
            </div>
          </section>

          <section className='alley-deep-section' id='negotiation-ready'>
            <div className='section-heading compact-heading'>
              <p className='eyebrow'>05 Negotiation Ready</p>
              <h2>출원 직후 협상 준비: 출원번호를 받은 순간 협상 카드가 생긴다</h2>
              <p>
                특허는 등록될 때까지 기다리는 자산이 아닙니다. 출원번호와 출원일이 생기면 기술 선점 사실을 설명할 수 있고, 기업에게 검토를 요청할 수 있습니다. 출원 당일부터 기술요약서, 타겟 기업, 제안자료, 협상 기준선을 준비해야 합니다.
              </p>
            </div>
            <div className='platform-bridge-grid'>
              {negotiationCards.map(([title, description]) => (
                <article className='platform-bridge-card' key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className='alley-deep-section' id='valuation-enterprise'>
            <div className='section-heading compact-heading'>
              <p className='eyebrow'>06 Valuation & Enterprise Access</p>
              <h2>기술평가·기업접근: 발명을 기업 검토용 언어로 바꾼다</h2>
              <p>
                기업은 아이디어보다 검증된 언어를 봅니다. 기술가치평가서, 사업성 요약, NTB와 국가 기술거래 플랫폼 등록, 특허법인·기술거래사 협업은 개인 발명가의 주장을 기업 검토 가능한 자료로 바꾸는 단계입니다.
              </p>
            </div>
            <div className='platform-bridge-grid'>
              {valuationCards.map(([title, description]) => (
                <article className='platform-bridge-card' key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className='alley-deep-section' id='licensing-content'>
            <div className='section-heading compact-heading'>
              <p className='eyebrow'>07 Content & Licensing</p>
              <h2>콘텐츠 홍보·라이선싱 실행: 기술은 설명되어야 팔린다</h2>
              <p>
                출원된 기술은 서류로만 남기지 않습니다. 특허 연계 전자책, 교보문고 링크, 기술 소개 상세페이지, 홍보영상, 유튜브 콘텐츠, 기업 제안 PDF로 번역되어 시장과 기업이 이해할 수 있는 자산이 됩니다. 그 다음 매각·기술이전·라이선싱·로열티·공동사업화 중 맞는 루트를 선택합니다.
              </p>
            </div>
            <div className='platform-bridge-grid'>
              {contentCards.map(([title, description]) => (
                <article className='platform-bridge-card' key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
            <div className='alley-platform-map'>
              <span>전자책</span>
              <span>홍보영상</span>
              <span>기술제안서</span>
              <span>거래 플랫폼</span>
              <span>라이선싱·매각</span>
            </div>
          </section>

          <div className='alley-platform-cta alley-execution-cta' aria-label='7단계 골목특허 수익화 실행 허브'>
            <div>
              <p className='eyebrow'>Execution Hub</p>
              <h2>7단계 수익화 엔진은 실행 허브로 연결됩니다</h2>
              <p>
                이 페이지는 골목특허를 찾는 전략 지도입니다. 실제 실행은 플랫폼, 출원 포트폴리오, 특허연계 도서, 홍보영상, 멤버십, 회사 문의 동선으로 이어집니다.
              </p>
              <div className='alley-execution-guide' aria-label='실행 허브 카드 안내'>
                <span>아래 카드는 모두 클릭 가능</span>
                <span>도서·영상은 새 창</span>
                <span>프리미엄은 잠금 안내</span>
              </div>
            </div>
            <div className='alley-execution-hub'>
              {executionHubCards.map((card) => (
                <a
                  className='alley-execution-card'
                  href={card.href}
                  key={card.title}
                  rel={card.external ? 'noreferrer' : undefined}
                  target={card.external ? '_blank' : undefined}
                >
                  <span>{card.label}</span>
                  <em>{card.hint}</em>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <strong>{card.cta} →</strong>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
