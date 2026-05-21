import { patents } from '../../data/patents';
import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';
import { PremiumPreviewFrame } from '../premium/PremiumPreviewFrame';

const patentDisplayTitles: Record<string, string> = {
  'patent-001': '피지컬 AI 사고회피·책임증명',
  'patent-002': '지능형 특허 명세서 자동 생성',
  'patent-003': 'AI 반도체 보안 게이트웨이',
  'patent-004': '피지컬 AI 에너지 최적화',
  'patent-005': '휴대용 금속 순도 판별 장치',
  'patent-006': 'AI 구취 분석 장치·시스템',
  'patent-007': '자동 오일 도포 장치',
  'patent-008': '익명 수배자 식별 시스템',
  'patent-009': '신용평가 배제형 주식담보대출',
};

const getApplicationNumber = (applicationInfo: string) => applicationInfo.split('·')[0]?.trim() ?? applicationInfo;

const ipClusters = [
  {
    label: 'Archive A',
    title: '특허 자동화·권리화 엔진',
    categories: ['특허 자동화'],
  },
  {
    label: 'Archive B',
    title: '피지컬 AI·에너지·안전 제어',
    categories: ['피지컬 AI'],
  },
  {
    label: 'Archive C',
    title: 'AI 보안·엣지 영상 분석',
    categories: ['AI 보안', '엣지 영상 분석'],
  },
  {
    label: 'Archive D',
    title: '소재 판별·헬스케어 센싱',
    categories: ['분석 장치', '헬스케어 분석'],
  },
  {
    label: 'Archive E',
    title: '디지털 금융·생활 자동화',
    categories: ['디지털 금융', '생활 자동화'],
  },
];

const futurePatentFields = [
  {
    group: 'AI 컴퓨팅 인프라·AI 반도체',
    signal: '국가 AI 경쟁력, 고성능 컴퓨팅, AI 반도체, 데이터센터 투자 흐름',
    candidates: ['추론 최적화', '전력 효율', '온디바이스 연산'],
  },
  {
    group: '제조 AX·스마트팩토리',
    signal: '제조업 생산성, 품질검사, 설비 예지보전, 공정 자동화 수요',
    candidates: ['불량 예측', '공정 최적화', '설비 진단'],
  },
  {
    group: '공공 AX·안전·행정 자동화',
    signal: '공공서비스 AI 전환, 재난안전, 민원·행정 자동화, 도시 인프라 관리',
    candidates: ['위험 예측', '행정 자동화', '시설 관리'],
  },
  {
    group: '의료·바이오 AI',
    signal: '디지털 헬스케어, 진단 보조, 개인 맞춤형 예측, 병원 업무 자동화',
    candidates: ['조기진단', '진료 보조', '건강 예측'],
  },
  {
    group: '에너지·전력망·배터리 AX',
    signal: '전력 수요 예측, 에너지 효율, 배터리 관리, 분산전원 운영',
    candidates: ['수요 예측', '배터리 진단', '에너지 최적화'],
  },
  {
    group: '모빌리티·로봇·물류 AX',
    signal: '자율이동, 로봇 운영, 물류 자동화, 현장 장비 지능화',
    candidates: ['경로 최적화', '로봇 운영', '물류 예측'],
  },
];

const radarSignals = ['정부 정책', '예산 집중', '기업 투자', '해외 특허 지형', '국내 권리화 공백'];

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
            <span>정책·예산 기반 미래 지형</span>
            <span>기업 추진 방향 기반 사냥터</span>
            <span>프리미엄 회원 전용 세부 열람</span>
          </div>
        </section>

        <section className='section' aria-labelledby='premium-ip-terrain-title'>
          <PremiumPreviewFrame previewKey='patentPortfolio'>
            <div className='ip-terrain-command' id='premium-ip-terrain-title'>
              <div>
                <p className='eyebrow'>Strategic Archive</p>
                <h2>현재 자산은 발자취로, 미래 후보는 정책·시장 신호로 본다</h2>
                <p>
                  현재 보유 IP는 캔히로직이 축적한 출원 발자취입니다. 향후 골목특허 후보는 현재 보유 IP에서 억지로 확장하지 않고, 정부 정책·예산 흐름·기업 사업 추진 방향·해외 특허 지형·국내 권리화 공백을 기준으로 별도 시뮬레이션합니다.
                </p>
              </div>
              <div className='ip-terrain-radar' aria-label='미래 골목특허 탐색 레이더'>
                <span>정책</span>
                <span>예산</span>
                <span>기업</span>
                <span>공백</span>
              </div>
            </div>

            <section className='ip-terrain-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Current IP Archive</p>
                <h2>현재 보유 IP 아카이브</h2>
                <p>현재 출원자산은 캔히로직의 IP 발자취입니다. 신규 출원이 추가될 때마다 이 아카이브 안에 계속 누적됩니다.</p>
              </div>
              <div className='ip-cluster-map' aria-label='현재 보유 IP 클러스터 맵'>
                <div className='ip-cluster-center'>
                  <span>CURRENT IP</span>
                  <strong>{String(patents.length).padStart(2, '0')}</strong>
                  <em>누적 출원자산</em>
                </div>
                {ipClusters.map((cluster) => {
                  const clusterPatents = patents.filter((patent) => cluster.categories.includes(patent.category));
                  return (
                    <article className='ip-cluster-node' key={cluster.title}>
                      <div className='ip-cluster-node-topline'>
                        <span>{cluster.label}</span>
                        <strong>{clusterPatents.length}</strong>
                      </div>
                      <h3>{cluster.title}</h3>
                      <div className='ip-mini-asset-stack'>
                        {clusterPatents.map((patent) => (
                          <em key={patent.id}>
                            <b>{patentDisplayTitles[patent.id] ?? patent.title}</b>
                            <small>{getApplicationNumber(patent.applicationInfo)}</small>
                          </em>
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
                <h2>정책·자금·기업 추진 방향 기반 미래 특허 지형</h2>
                <p>
                  아래 지형은 현재 보유 특허와의 연결성이 아니라, 향후 정부 정책과 예산이 몰리는 방향, 기업의 AX 사업 추진 방향, 해외 특허 밀도, 국내 권리화 공백을 기준으로 AI가 우선 탐색할 사냥터입니다.
                </p>
              </div>
              <div className='future-terrain-orbit' aria-label='정책·자금·기업 추진 방향 기반 미래 특허 지형 레이더'>
                <div className='future-terrain-core'>POLICY<br />MONEY<br />MARKET</div>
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

            <section className='ip-terrain-section ip-strategy-link-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Strategy Basis</p>
                <h2>미래 후보 산정 기준은 7단계 전략에서 확인합니다</h2>
                <p>이 페이지는 자산과 미래 사냥터를 보여주는 프리미엄 아카이브입니다. 후보 산정 방식과 수익화 로직은 공개 전략 페이지에서 확인할 수 있습니다.</p>
              </div>
              <div className='simulation-signal-grid'>
                {radarSignals.map((signal) => (
                  <span key={signal}>{signal}</span>
                ))}
              </div>
              <a className='ip-terrain-strategy-link' href='/premium/alley-patent-strategy'>7단계 골목특허 수익화 방안 보기 →</a>
            </section>
          </PremiumPreviewFrame>
        </section>
      </main>
      <Footer />
    </div>
  );
}
