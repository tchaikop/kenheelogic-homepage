import { patents } from '../../data/patents';
import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';
import { PremiumPreviewFrame } from '../premium/PremiumPreviewFrame';

const ipClusters = [
  {
    label: 'IP Automation',
    title: '특허 자동화·권리화 엔진',
    categories: ['특허 자동화'],
  },
  {
    label: 'Physical AI',
    title: '피지컬 AI·에너지·안전 제어',
    categories: ['피지컬 AI'],
  },
  {
    label: 'Edge Security',
    title: 'AI 보안·엣지 영상 분석',
    categories: ['AI 보안', '엣지 영상 분석'],
  },
  {
    label: 'Sensing & Health',
    title: '소재 판별·헬스케어 센싱',
    categories: ['분석 장치', '헬스케어 분석'],
  },
  {
    label: 'Finance & Daily AX',
    title: '디지털 금융·생활 자동화',
    categories: ['디지털 금융', '생활 자동화'],
  },
];

const futurePatentFields = [
  {
    group: '정책 데이터 연동형 IP 자동화',
    signal: 'AX 정책·예산·해외특허망·국내 권리화 공백',
    candidates: ['기술골목 탐색', '공백 스코어링', '명세서 구조화'],
  },
  {
    group: '피지컬 AI 안전·에너지 제어',
    signal: '로봇·드론·자율장치의 안전성·에너지·책임 기록 수요',
    candidates: ['위험도 제어', '정밀도 최적화', '책임 증명'],
  },
  {
    group: '온디바이스 AI·반도체 보안',
    signal: 'AI 반도체·엣지 AI 모듈·온디바이스 추론 보안 확대',
    candidates: ['자가 진단', '버스 보안', '무결성 검증'],
  },
  {
    group: '공공안전·생활센싱 AX',
    signal: '재난안전·보건·생활환경·공공시설 관리의 AI 전환',
    candidates: ['공공위험 예측', '생활질환 신호', '이상징후 경고'],
  },
  {
    group: '소재·진품 판별·산업검사',
    signal: '소재 신뢰성·진품 판별·스마트검사·산업현장 자동화',
    candidates: ['진품 판별', '순도 진단', '불량 탐지'],
  },
  {
    group: '디지털 금융·대안평가',
    signal: '비정형 자산·담보 유동성·자동화된 리스크 판단 확대',
    candidates: ['대안 평가', '담보유동성', '리스크 조정'],
  },
];

const radarSignals = ['AX 정책 신호', '해외특허 밀도', '국내 권리화 공백', '4년 내 진입 가능성', '기업 수요 가능성'];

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
            <span>현재 자산과 미래 사냥터 분리 운영</span>
            <span>프리미엄 회원 전용 세부 열람</span>
          </div>
        </section>

        <section className='section' aria-labelledby='premium-ip-terrain-title'>
          <PremiumPreviewFrame previewKey='patentPortfolio'>
            <div className='ip-terrain-command' id='premium-ip-terrain-title'>
              <div>
                <p className='eyebrow'>Strategic Archive</p>
                <h2>현재 자산은 발자취로, 미래 후보는 별도 사냥터로 본다</h2>
                <p>
                  현재 보유 IP는 캔히로직이 축적한 출원 발자취입니다. 향후 골목특허 후보는 과거 출원과 억지로 연결하지 않고, AX 정책 흐름·해외 특허 지형·국내 권리화 공백을 기준으로 별도 시뮬레이션합니다.
                </p>
              </div>
              <div className='ip-terrain-radar' aria-label='미래 골목특허 탐색 레이더'>
                <span>AX 정책</span>
                <span>해외 특허</span>
                <span>국내 공백</span>
                <span>미래 후보</span>
              </div>
            </div>

            <section className='ip-terrain-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Current IP Archive</p>
                <h2>현재 보유 IP 아카이브</h2>
                <p>현재 출원자산은 기술 분야별 클러스터로 정리되며, 신규 출원이 추가될 때마다 같은 아카이브 안에 계속 누적됩니다.</p>
              </div>
              <div className='ip-cluster-map' aria-label='현재 보유 IP 클러스터 맵'>
                <div className='ip-cluster-center'>CURRENT IP</div>
                {ipClusters.map((cluster) => {
                  const clusterPatents = patents.filter((patent) => cluster.categories.includes(patent.category));
                  return (
                    <article className='ip-cluster-node' key={cluster.title}>
                      <span>{cluster.label}</span>
                      <h3>{cluster.title}</h3>
                      <div className='ip-mini-asset-stack'>
                        {clusterPatents.map((patent) => (
                          <em key={patent.id}>{patent.category}</em>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className='ip-terrain-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Future Alley Patent Radar</p>
                <h2>향후 골목특허 예상 지형</h2>
                <p>
                  이 지형은 확정 출원명이 아니라, 정부 AX 추진 방향, 산업별 AI 전환 압력, 해외 선도 특허 흐름, 국내 권리화 공백을 함께 고려해 우선 탐색할 수 있는 기술골목입니다.
                </p>
              </div>
              <div className='future-terrain-orbit' aria-label='향후 골목특허 예상 지형 레이더'>
                <div className='future-terrain-core'>AI SIMULATION</div>
                {futurePatentFields.map((field, index) => (
                  <article className='future-orbit-node' key={field.group}>
                    <strong>{String(index + 1).padStart(2, '0')}</strong>
                    <h3>{field.group}</h3>
                    <p>{field.signal}</p>
                    <div>
                      {field.candidates.map((candidate) => (
                        <span key={candidate}>{candidate}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className='ip-terrain-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Simulation Criteria</p>
                <h2>미래 후보 산정 기준</h2>
                <p>향후 골목특허 후보는 현재 보유 IP와의 연결성이 아니라, 정책 신호와 권리화 공백을 기준으로 별도 산정됩니다.</p>
              </div>
              <div className='simulation-signal-grid'>
                {radarSignals.map((signal) => (
                  <span key={signal}>{signal}</span>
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
