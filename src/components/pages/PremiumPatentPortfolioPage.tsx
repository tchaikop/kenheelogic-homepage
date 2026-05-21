import { patents } from '../../data/patents';
import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';
import { PremiumPreviewFrame } from '../premium/PremiumPreviewFrame';

const ipClusters = [
  {
    label: 'IP Automation',
    title: '특허 자동화·권리화 엔진',
    description: '특허망 분석, 출원 후보 구조화, 명세서 자동화로 확장되는 핵심 기반 축입니다.',
    categories: ['특허 자동화'],
  },
  {
    label: 'Physical AI',
    title: '피지컬 AI·에너지·안전 제어',
    description: '물리 세계에서 작동하는 AI의 에너지, 위험도, 사고 회피, 책임 증명을 다루는 축입니다.',
    categories: ['피지컬 AI'],
  },
  {
    label: 'Edge Security',
    title: 'AI 보안·엣지 영상 분석',
    description: '온디바이스 AI, 내부 버스 보안, 익명 식별, 엣지 분석으로 이어지는 보안·감시 축입니다.',
    categories: ['AI 보안', '엣지 영상 분석'],
  },
  {
    label: 'Sensing & Health',
    title: '소재 판별·헬스케어 센싱',
    description: '금속 순도 판별, 생체·구강 가스 분석, 생활형 정밀센싱으로 확장되는 분석 장치 축입니다.',
    categories: ['분석 장치', '헬스케어 분석'],
  },
  {
    label: 'Finance & Daily AX',
    title: '디지털 금융·생활 자동화',
    description: '담보 기반 금융 구조와 생활형 자동화 장치로 연결되는 응용 사업화 축입니다.',
    categories: ['디지털 금융', '생활 자동화'],
  },
];

const futurePatentFields = [
  {
    group: '정책 데이터 연동형 IP 자동화',
    signal: '국가 AX 과제·예산·정책자료·해외특허망 결합',
    candidates: [
      '정책 데이터 연동형 기술골목 탐색 및 출원 후보 추천 시스템',
      '다국가 특허망 기반 국내 권리화 공백 스코어링 엔진',
      'AX 산업별 특허 후보 자동 분류 및 명세서 구조화 플랫폼',
    ],
  },
  {
    group: '피지컬 AI 안전·에너지 제어',
    signal: '로봇·드론·자율장치의 안전성, 잔여 에너지, 실시간 위험도 제어 수요',
    candidates: [
      '동적 환경 위험도 기반 피지컬 AI 자율행동 최적화 시스템',
      '엣지 연산 부하 및 잔여 에너지 연동형 로봇 정밀도 제어 시스템',
      '현장 위험도 기반 피지컬 AI 책임 기록 및 사후 증명 시스템',
    ],
  },
  {
    group: '온디바이스 AI·반도체 보안',
    signal: 'AI 반도체, 엣지 AI 모듈, 온디바이스 추론 보안의 확대',
    candidates: [
      '온디바이스 AI 가속기의 보안 상태 자가 진단 및 실시간 차단 시스템',
      '엣지 AI 모듈용 이상 버스 트래픽 탐지 기반 보안 게이트웨이',
      'AI 추론 경로 무결성 검증을 위한 경량 보안 인터커넥트 장치',
    ],
  },
  {
    group: '공공안전·생활센싱 AX',
    signal: '재난안전, 보건, 생활환경, 공공시설 관리의 AI 전환 흐름',
    candidates: [
      '다중 센서 융합 기반 공공위험 예측 및 현장 우선순위 추천 시스템',
      'AI 기반 구강·호흡 성분 분석을 이용한 생활질환 조기 위험도 평가 시스템',
      '생활공간 센서 데이터 기반 이상징후 탐지 및 개인 맞춤형 경고 플랫폼',
    ],
  },
  {
    group: '소재·진품 판별·산업검사',
    signal: '소재 신뢰성, 진품 판별, 스마트검사, 산업현장 자동화 수요',
    candidates: [
      '멀티스펙트럼 및 임피던스 복합 분석 기반 귀금속 진품 판별 장치',
      '휴대형 소재 순도 판별용 AI 진단 시스템',
      '스마트팩토리용 멀티센서 불량 탐지 및 공정 최적화 시스템',
    ],
  },
  {
    group: '디지털 금융·대안평가',
    signal: '비정형 자산, 담보 유동성, 자동화된 리스크 판단의 확대',
    candidates: [
      '비정형 자산 기반 대안 신용평가 연계 대출 구조화 시스템',
      'AI 기반 담보유동성 예측형 자산관리·대출 의사결정 시스템',
      '시장 변동성 연동형 디지털 담보 리스크 조정 플랫폼',
    ],
  },
];

export function PremiumPatentPortfolioPage() {
  return (
    <div className='page-shell premium-ip-page ip-terrain-page' id='top'>
      <Header />
      <main>
        <section className='section premium-ip-hero ip-terrain-hero'>
          <a className='premium-ip-back-link' href='/'>
            ← 랜딩페이지로 돌아가기
          </a>
          <p className='eyebrow'>Premium IP Terrain Archive</p>
          <h1>현재 보유 IP와 향후 골목특허 예상 지형</h1>
          <p className='premium-ip-lead'>
            캔히로직이 축적한 출원자산과, AI 기반 골목특허 탐색 전략을 통해 도출한 향후 유망 특허 후보 지형을 함께 보여주는 프리미엄 아카이브입니다.
          </p>
          <div className='ip-terrain-metrics' aria-label='프리미엄 IP 지형 요약'>
            <span>계속 확장되는 출원자산</span>
            <span>AX 정책 흐름 기반 예상 지형</span>
            <span>현재 IP와 미래 후보군 연결</span>
            <span>프리미엄 회원 전용 세부 열람</span>
          </div>
        </section>

        <section className='section' aria-labelledby='premium-ip-terrain-title'>
          <PremiumPreviewFrame previewKey='patentPortfolio'>
            <div className='ip-terrain-command' id='premium-ip-terrain-title'>
              <div>
                <p className='eyebrow'>Strategic Archive</p>
                <h2>특허 사냥의 발자취와 다음 사냥터를 함께 본다</h2>
                <p>
                  이 공간은 단순한 보유출원 목록이 아닙니다. 현재 축적된 IP 자산을 기술군별로 묶고, 대한민국의 AX 추진 흐름과 산업별 AI 전환 방향을 기준으로 다음에 노릴 수 있는 골목특허 후보 지형을 함께 배치한 프리미엄 전략 지도입니다.
                </p>
              </div>
              <div className='ip-terrain-radar' aria-label='현재 IP와 미래 후보 지형 레이더'>
                <span>현재 IP</span>
                <span>정책 신호</span>
                <span>국내 공백</span>
                <span>미래 후보</span>
              </div>
            </div>

            <section className='ip-terrain-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Current IP Clusters</p>
                <h2>현재 보유 출원자산 클러스터</h2>
                <p>
                  현재 출원자산은 기술 분야별 클러스터로 정리되며, 신규 출원이 추가될 때마다 같은 지형 안에 계속 누적됩니다.
                </p>
              </div>
              <div className='ip-cluster-grid'>
                {ipClusters.map((cluster) => {
                  const clusterPatents = patents.filter((patent) => cluster.categories.includes(patent.category));
                  return (
                    <article className='ip-cluster-card' key={cluster.title}>
                      <span>{cluster.label}</span>
                      <h3>{cluster.title}</h3>
                      <p>{cluster.description}</p>
                      <div className='ip-cluster-list'>
                        {clusterPatents.map((patent) => (
                          <strong key={patent.id}>{patent.title}</strong>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className='ip-terrain-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Future Alley Patent Terrain</p>
                <h2>향후 골목특허 예상 지형</h2>
                <p>
                  아래 후보군은 확정 출원명이 아니라, 정부 AX 추진 방향, 산업별 AI 전환 압력, 해외 선도 특허 흐름, 국내 권리화 공백을 함께 고려해 우선 탐색할 수 있는 기술골목입니다. 실제 출원 전에는 KIPRIS 선행기술 조사와 청구항 차별화 검토를 거칩니다.
                </p>
              </div>
              <div className='future-terrain-grid'>
                {futurePatentFields.map((field, index) => (
                  <article className='future-terrain-card' key={field.group}>
                    <div className='future-terrain-topline'>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <strong>{field.group}</strong>
                    </div>
                    <p>{field.signal}</p>
                    <div className='future-candidate-stack'>
                      {field.candidates.map((candidate) => (
                        <em key={candidate}>{candidate}</em>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className='ip-terrain-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>IP Expansion Map</p>
                <h2>현재 IP와 미래 골목특허 연결 지도</h2>
                <p>
                  현재 보유 자산은 서로 떨어진 목록이 아니라, 향후 특허 사냥의 기준점입니다. 특허 자동화, 피지컬 AI, 보안, 센싱, 금융, 생활 AX의 현재 축이 미래 후보군으로 확장됩니다.
                </p>
              </div>
              <div className='ip-expansion-map' aria-label='현재 IP와 미래 골목특허 연결 지도'>
                {['특허 자동화', '피지컬 AI', 'AI 보안', '센싱·헬스케어', '소재 판별', '디지털 금융', '생활 AX'].map((node) => (
                  <span key={node}>{node}</span>
                ))}
              </div>
            </section>
          </PremiumPreviewFrame>
        </section>
      </main>
      <Footer />
    </div>
  );
}
