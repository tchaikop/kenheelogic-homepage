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

const heroSignals = [
  '출원자산',
  '글로벌 특허망',
  '국내 권리화 공백',
  '국가 정책·자금 방향',
  '기업 추진 신호',
  'AI 기술골목',
];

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

const terrainBoards = [
  {
    id: 'global',
    eyebrow: 'GLOBAL PATENT RADAR',
    title: '글로벌 특허망 레이더',
    tools: ['KIPRIS', 'Google Patents', 'USPTO', 'EPO / Espacenet', 'CNIPA', 'The Lens'],
    checks: ['출원인별 밀도', 'IPC / CPC 분포', '연도별 추이', '피인용 관계', 'Prior Art Finder', '중복 위험'],
  },
  {
    id: 'domestic',
    eyebrow: 'KIPRIS GAP MAP',
    title: '국내 권리화 공백',
    tools: ['KIPRIS 상세검색', 'IPC / CPC 분류', '최근 5년 출원 흐름', '국내 주요 출원인'],
    checks: ['미출원 응용영역', '권리화 공백', '개인·중소기업 진입성', '키워드 공백'],
  },
  {
    id: 'policy',
    eyebrow: 'NATIONAL SIGNAL BOARD',
    title: '국가 정책·자금 방향',
    tools: ['AI 3대 강국', 'AI 반도체', 'UAM', '드론·군집드론', '사법 AI', '의료 AI'],
    checks: ['제조 AX', '공공 AI', '재난·안전 AI', '에너지·전력 AI'],
  },
  {
    id: 'market',
    eyebrow: 'MARKET / COMPANY MAP',
    title: '기업 추진 신호',
    tools: ['대기업 투자', '공공 실증', '산업 도입', '운영 병목'],
    checks: ['조달 가능성', '라이선싱 가능성', '표준화 가능성', '구매 가능성'],
  },
];

const aiAlleyCoreChips = ['교집합 후보', '차별점 압축', '신규성 위험 제거', '청구항 방향', '우선 검증 대상', '다음 IP 후보군'];

const candidateClusters = [
  {
    axis: 'AI 인프라',
    signal: 'AI INFRA / EDGE / POWER',
    candidates: [
      {
        code: 'T-01',
        title: '기관형 AI 서버 전력·발열 운영 스케줄러',
        global: ['Google Patents', 'USPTO', 'EPO'],
        domestic: ['KIPRIS', 'IPC/CPC', '서버 운영'],
        signal: ['AI 인프라', '공공기관 AI', '전력비 절감'],
        hook: 'AI 서버를 더 사는 것이 아니라, 있는 서버를 덜 뜨겁고 싸게 쓰는 후보',
      },
      {
        code: 'T-02',
        title: '온디바이스 AI 작업 선택·배터리 예측 시스템',
        global: ['Google Patents', 'CNIPA', 'Edge AI'],
        domestic: ['KIPRIS', '온디바이스', '배터리 예측'],
        signal: ['AI 반도체', '모바일 AI', '현장 단말'],
        hook: 'AI 기능을 켜기 전에 배터리와 처리 가능성을 먼저 판단하는 후보',
      },
    ],
  },
  {
    axis: 'UAM·저고도 항공교통',
    signal: 'K-UAM / LOW ALTITUDE / VERTIPORT',
    candidates: [
      {
        code: 'T-03',
        title: '버티포트 혼잡·탑승 동선 예측 시스템',
        global: ['USPTO', 'EPO', 'Vertiport'],
        domestic: ['KIPRIS', 'UAM', '승객 동선'],
        signal: ['K-UAM', '도심항공교통', '운영 병목'],
        hook: '하늘길보다 먼저 막히는 지상 동선을 권리화하는 후보',
      },
      {
        code: 'T-04',
        title: '저고도 운항 지연·대체 이동 안내 시스템',
        global: ['Google Patents', 'EPO', 'UAM Delay'],
        domestic: ['KIPRIS', '저고도 교통', '대체 경로'],
        signal: ['UAM 실증', '교통 연계', '승객 안내'],
        hook: '항공관제 정보를 시민의 대기시간과 이동 선택으로 번역하는 후보',
      },
    ],
  },
  {
    axis: '드론·군집드론·안티드론',
    signal: 'DRONE SAFETY / UTM / COMPLIANCE',
    candidates: [
      {
        code: 'T-05',
        title: '다중 드론 비행구역 충돌위험 시각화 시스템',
        global: ['USPTO', 'CNIPA', 'UTM'],
        domestic: ['KIPRIS', '드론 관제', '충돌위험'],
        signal: ['드론 안전관리', '도심 운항', '시설 보호'],
        hook: '여러 대의 드론이 같은 하늘을 쓸 때 위험한 길목을 먼저 보여주는 후보',
      },
      {
        code: 'T-06',
        title: '민간 드론 비행제한구역 사전 경고·로그 시스템',
        global: ['Google Patents', 'EPO', 'No-fly zone'],
        domestic: ['KIPRIS', '비행제한구역', '운항 기록'],
        signal: ['민간 안전', '규정 준수', '공공시설 보호'],
        hook: '드론을 띄우기 전에 그 하늘이 열려 있는지 알려주는 후보',
      },
    ],
  },
  {
    axis: '사법 AI',
    signal: 'LEGAL DOCUMENT AI / DE-ID / CASE RECORD',
    candidates: [
      {
        code: 'T-07',
        title: '판결문 개인정보 잔존위험 검증 시스템',
        global: ['Google Patents', 'Legal De-ID', 'PII'],
        domestic: ['KIPRIS', '판결문', '비식별화'],
        signal: ['사법 AI', '판결문 공개', '개인정보 보호'],
        hook: '판결문 공개 전에 남아 있는 개인정보 흔적을 잡아내는 후보',
      },
      {
        code: 'T-08',
        title: '사건기록 쟁점·증거목록 자동 정렬 시스템',
        global: ['USPTO', 'EPO', 'Case Record'],
        domestic: ['KIPRIS', '증거목록', '문서 요약'],
        signal: ['법원 문서 디지털화', '기록 검토', '검색 병목'],
        hook: '수천 쪽 기록에서 쟁점과 증거의 길을 먼저 정리하는 후보',
      },
    ],
  },
  {
    axis: '의료 AI',
    signal: 'MEDICAL WORKFLOW / PATIENT EXPLANATION',
    candidates: [
      {
        code: 'T-09',
        title: '진료 전 문진 답변 구조화·위험 키워드 요약 시스템',
        global: ['Google Patents', 'Medical Intake', 'Clinical Summary'],
        domestic: ['KIPRIS', '문진', '진료기록 요약'],
        signal: ['의료 AI', '병원 업무 자동화', '대기 단축'],
        hook: '환자가 말한 증상을 의사가 바로 볼 수 있는 진료 전 지도로 바꾸는 후보',
      },
      {
        code: 'T-10',
        title: '검사결과 쉬운 설명문·추가문의 생성 시스템',
        global: ['USPTO', 'EPO', 'Patient Report'],
        domestic: ['KIPRIS', '검사결과 설명', '환자 안내'],
        signal: ['환자 설명', '상담 병목', '의료문서'],
        hook: '어려운 검사표를 다음 행동이 보이는 문장으로 바꾸는 후보',
      },
    ],
  },
  {
    axis: '제조 AX',
    signal: 'SME FACTORY / QUALITY / WORKFLOW',
    candidates: [
      {
        code: 'T-11',
        title: '중소공장 작업순서 편차 감지·알림 시스템',
        global: ['Google Patents', 'Workflow Deviation', 'Factory'],
        domestic: ['KIPRIS', '작업순서', '공정 편차'],
        signal: ['제조 AX', '스마트공장', '숙련자 의존 해소'],
        hook: '숙련자의 감으로 하던 작업 순서를 데이터로 붙잡는 후보',
      },
      {
        code: 'T-12',
        title: '불량 원인 메모 자동 구조화·재발 패턴 추적 시스템',
        global: ['USPTO', 'EPO', 'Defect Cause'],
        domestic: ['KIPRIS', '불량 원인', '품질 메모'],
        signal: ['품질관리', '중소 제조 데이터화', '재발 방지'],
        hook: '공장 메모 한 줄을 품질 개선 데이터로 바꾸는 후보',
      },
    ],
  },
  {
    axis: '공공행정 AI',
    signal: 'PUBLIC COMPLAINT / DOCUMENT VALIDATION',
    candidates: [
      {
        code: 'T-13',
        title: '민원 문장 담당부서·처리유형 추천 시스템',
        global: ['Google Patents', 'Complaint Classification', 'RAG'],
        domestic: ['KIPRIS', '민원 분류', '담당부서'],
        signal: ['공공 AI', '민원 자동화', '행정 효율'],
        hook: '민원이 들어오는 순간 어느 부서가 봐야 하는지 알려주는 후보',
      },
      {
        code: 'T-14',
        title: '제출서류 누락·오류 사전 점검 시스템',
        global: ['USPTO', 'EPO', 'Document Validation'],
        domestic: ['KIPRIS', '제출서류', '오류 점검'],
        signal: ['디지털 정부', '반려 감소', '접수 자동화'],
        hook: '접수 후 반려가 아니라 제출 전에 빠진 서류를 잡아내는 후보',
      },
    ],
  },
  {
    axis: '재난·안전 AI',
    signal: 'CLIMATE RISK / LOCAL SAFETY',
    candidates: [
      {
        code: 'T-15',
        title: '폭염 취약가구 방문 우선순위 산정 시스템',
        global: ['Google Patents', 'Heatwave Risk', 'Vulnerable'],
        domestic: ['KIPRIS', '폭염', '취약가구'],
        signal: ['재난안전', '고령화', '지자체 대응'],
        hook: '폭염 문자를 보내는 데서 끝나지 않고 먼저 찾아갈 집을 정하는 후보',
      },
      {
        code: 'T-16',
        title: '침수 위험 골목길 회피·생활동선 안내 시스템',
        global: ['USPTO', 'EPO', 'Flood Route'],
        domestic: ['KIPRIS', '침수위험', '보행동선'],
        signal: ['기후재난', '도시 안전', '생활 경로'],
        hook: '비가 올 때 어느 골목을 피해야 하는지 알려주는 후보',
      },
    ],
  },
  {
    axis: '에너지·전력 AI',
    signal: 'DEMAND RESPONSE / EV CHARGING',
    candidates: [
      {
        code: 'T-17',
        title: '전기요금제 기반 가전 사용순서 추천 시스템',
        global: ['Google Patents', 'Demand Response', 'Appliance'],
        domestic: ['KIPRIS', '전기요금제', '가전 사용'],
        signal: ['에너지 절감', '전력 피크', '소상공인'],
        hook: '전기를 덜 쓰라는 말 대신 언제 쓰면 싼지를 알려주는 후보',
      },
      {
        code: 'T-18',
        title: '전기차 충전소 대기·우회 예측 시스템',
        global: ['USPTO', 'CNIPA', 'EV Queue'],
        domestic: ['KIPRIS', '전기차 충전', '대기 예측'],
        signal: ['충전 인프라', '전력 피크', '사용자 편의'],
        hook: '충전소에 도착하기 전에 줄이 생길지 먼저 보여주는 후보',
      },
    ],
  },
  {
    axis: '콘텐츠 진위·AI 표시',
    signal: 'PROVENANCE / WATERMARK / FALSE AD',
    candidates: [
      {
        code: 'T-19',
        title: 'AI 생성 콘텐츠 표시 유지·변형 이력 추적 시스템',
        global: ['Google Patents', 'AI Watermark', 'Provenance'],
        domestic: ['KIPRIS', 'AI 표시', '콘텐츠 이력'],
        signal: ['AI 표시 의무', '저작권', '플랫폼 신뢰'],
        hook: '콘텐츠가 바뀌어도 AI 생성 흔적과 출처를 남기는 후보',
      },
      {
        code: 'T-20',
        title: '허위 AI 광고 신고·증거 패키징 시스템',
        global: ['USPTO', 'EPO', 'Synthetic Media'],
        domestic: ['KIPRIS', '허위광고', '증거 보존'],
        signal: ['소비자 보호', '플랫폼 규제', '신고 자동화'],
        hook: '가짜 광고를 캡처에서 끝내지 않고 증거 묶음으로 바꾸는 후보',
      },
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
            ← 홈으로 돌아가기
          </a>
          <div className='ip-hero-grid'>
            <div>
              <p className='eyebrow'>IP Terrain Archive</p>
              <h1>현재 보유 IP와 향후 골목특허 예상 지형</h1>
              <p className='premium-ip-lead'>확보한 출원자산과 다음 IP 후보 지형을 보여주는 프리미엄 IP 아카이브</p>
              <div className='ip-terrain-metrics ip-hero-signal-strip' aria-label='IP 지형 요약'>
                {heroSignals.map((signal) => (
                  <span key={signal}>{signal}</span>
                ))}
              </div>
            </div>
            <aside className='ip-hero-showcase' aria-label='프리미엄 IP 아카이브 요약'>
              <span>IP ASSET BOARD</span>
              <strong>확보 출원자산</strong>
              <em>CURRENT RIGHTS DATA</em>
              <span>FUTURE TERRAIN</span>
              <strong>다음 후보 지형</strong>
              <em>PATENT RADAR OUTPUT</em>
            </aside>
          </div>
        </section>

        <section className='section' aria-labelledby='premium-ip-terrain-title'>
          <PremiumPreviewFrame previewKey='patentPortfolio'>
            <section className='ip-terrain-section'>
              <div className='section-heading compact-heading' id='premium-ip-terrain-title'>
                <p className='eyebrow'>Current IP Archive</p>
                <h2>현재 보유 IP 아카이브</h2>
                <p>확보한 출원자산을 기술군별로 정리하고, 현재 권리 이전·라이선싱 검토 자산으로 관리 중입니다.</p>
              </div>
              <div className='ip-cluster-map' aria-label='현재 보유 IP 클러스터 맵'>
                <div className='ip-cluster-center'>
                  <span>CURRENT IP CORE</span>
                  <strong>{patents.length}</strong>
                  <em>현재 정리된 출원자산</em>
                  <small>권리화 검토 자산</small>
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

            <section className='ip-terrain-section future-terrain-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Future Terrain Console</p>
                <h2>향후 골목특허 예상 지형</h2>
                <p>해외 특허망, 국내 권리화 공백, 국가 정책·자금, 기업 추진 신호를 교차 검토해 다음 IP 후보군을 추적합니다.</p>
              </div>

              <div className='future-console' aria-label='향후 골목특허 예상 지형 분석 콘솔'>
                <div className='future-board-grid'>
                  {terrainBoards.map((board) => (
                    <article className={`future-signal-board future-signal-board-${board.id}`} key={board.id}>
                      <span>{board.eyebrow}</span>
                      <h3>{board.title}</h3>
                      <div className='future-tool-chip-grid'>
                        {board.tools.map((tool) => (
                          <em key={tool}>{tool}</em>
                        ))}
                      </div>
                      <div className='future-check-chip-grid'>
                        {board.checks.map((check) => (
                          <small key={check}>{check}</small>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>

                <div className='ai-alley-core' aria-label='AI 기술골목 교집합 코어'>
                  <span>AI ALLEY CORE</span>
                  <strong>AI 기술골목</strong>
                  <p>글로벌 특허망 · 국내 공백 · 정책 자금 · 기업 신호가 만나는 교차 검토 영역</p>
                  <div>
                    {aiAlleyCoreChips.map((chip) => (
                      <em key={chip}>{chip}</em>
                    ))}
                  </div>
                </div>

                <div className='simulation-output-band'>
                  <span>Simulation Output</span>
                  <strong>신규 골목특허 후보군</strong>
                  <em>검증 대상 후보 · 청구항 방향 · 우선 추적 지형</em>
                </div>
              </div>

              <div className='future-candidate-heading'>
                <div>
                  <p className='eyebrow'>Simulation Output</p>
                  <h3>시뮬레이션 결과: 신규 골목특허 후보군</h3>
                </div>
                <p>글로벌 특허망, 국내 권리화 공백, 국가 정책·자금 방향, 기업 추진 신호를 교차 검토해 우선 추적할 후보 지형입니다.</p>
              </div>

              <div className='future-candidate-cluster-map' aria-label='시뮬레이션 결과 신규 골목특허 후보군'>
                {candidateClusters.map((cluster) => (
                  <section className='future-candidate-cluster' key={cluster.axis}>
                    <div className='future-cluster-heading'>
                      <span>{cluster.signal}</span>
                      <h4>{cluster.axis}</h4>
                      <em>후보 {cluster.candidates.length}개</em>
                    </div>
                    <div className='future-candidate-pair'>
                      {cluster.candidates.map((candidate) => (
                        <article className='future-candidate-card' key={candidate.code}>
                          <div className='future-candidate-topline'>
                            <span>{candidate.code}</span>
                            <em>{cluster.axis}</em>
                          </div>
                          <h5>{candidate.title}</h5>
                          <dl>
                            <div>
                              <dt>GLOBAL CHECK</dt>
                              <dd>
                                {candidate.global.map((item) => (
                                  <span key={item}>{item}</span>
                                ))}
                              </dd>
                            </div>
                            <div>
                              <dt>DOMESTIC GAP</dt>
                              <dd>
                                {candidate.domestic.map((item) => (
                                  <span key={item}>{item}</span>
                                ))}
                              </dd>
                            </div>
                            <div>
                              <dt>POLICY / MARKET</dt>
                              <dd>
                                {candidate.signal.map((item) => (
                                  <span key={item}>{item}</span>
                                ))}
                              </dd>
                            </div>
                          </dl>
                          <p>{candidate.hook}</p>
                        </article>
                      ))}
                    </div>
                  </section>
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
