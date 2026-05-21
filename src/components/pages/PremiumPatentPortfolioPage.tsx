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

const futureTerrainStages = [
  {
    step: '01',
    title: '글로벌 특허 레이더',
    summary: '해외 특허의 출원 밀도, 주요 출원인, 피인용 흐름을 먼저 읽어 기술 숲의 방향을 잡습니다.',
    markers: ['해외 출원 밀도', '주요 플레이어', '피인용 흐름'],
  },
  {
    step: '02',
    title: 'KIPRIS 국내 공백 검증',
    summary: '국내 키워드, 최근 5년 출원 흐름, 출원인 분포를 대조해 아직 비어 있는 권리화 틈을 찾습니다.',
    markers: ['국내 출원 흐름', '키워드 공백', '권리화 틈'],
  },
  {
    step: '03',
    title: 'AI 기술골목 시뮬레이션',
    summary: 'AI에게 차별점, 구현수단, 청구항 방향을 반복 질의해 실제 출원 가능한 기술 골목으로 좁힙니다.',
    markers: ['차별점 추출', '구현수단', '청구항 방향'],
  },
  {
    step: '04',
    title: '정부 자금집행·국가 과제 신호판',
    summary: 'AI, 제조 AX, 반도체, 디지털 전환, 공공서비스 혁신처럼 예산과 과제가 몰리는 지점을 겹쳐 봅니다.',
    markers: ['정책 방향', '예산 신호', '국가 과제'],
  },
  {
    step: '05',
    title: '신규 골목특허 후보 20개 도출',
    summary: '1~4단계의 교집합에서 기존 보유 IP와 겹치지 않는 신규 후보만 별도로 선별합니다.',
    markers: ['교집합', '신규 후보', '우선순위'],
  },
];

const futureRadarSignals = ['해외 선행흐름', '국내 공백', '정책 자금', '기업 추진', '출원 속도'];

const futurePatentCandidates = [
  {
    code: 'A01',
    field: 'AI 인프라',
    title: 'AI 데이터센터 폐열 회수·냉각 운영 최적화',
    policySignal: 'AI 인프라와 고성능 컴퓨팅 투자 확대',
    driveSignal: '데이터센터 전력비·냉각비 절감 수요',
    gapSignal: '폐열 회수와 추론 부하 스케줄링을 함께 묶은 국내 권리화 틈',
    hook: 'AI 서버가 쓰고 버린 열까지 수익화하는 운영 특허 후보',
  },
  {
    code: 'A02',
    field: '반도체 제조',
    title: '첨단 패키징 미세결함 자동 판독·리포트 생성',
    policySignal: 'AI 반도체와 첨단 패키징 경쟁 심화',
    driveSignal: '반도체 검사 자동화와 수율 개선 투자',
    gapSignal: '검사 이미지, 공정 로그, 리포트 생성을 결합한 공백 가능성',
    hook: '수율 손실을 보고서 단계에서 바로 잡는 검사 특허 후보',
  },
  {
    code: 'A03',
    field: '제조 AX',
    title: '합성데이터 기반 불량검사 모델 검증 시스템',
    policySignal: '제조업 AI 전환과 스마트팩토리 고도화',
    driveSignal: '불량 샘플 부족 문제를 해결하려는 기업 수요',
    gapSignal: '합성데이터 신뢰도 평가와 현장 모델 배포 사이의 권리화 틈',
    hook: '불량 데이터가 부족한 공장도 AI 검사를 시작하게 하는 후보',
  },
  {
    code: 'A04',
    field: '설비 예지보전',
    title: '소리·진동·전류 패턴 결합 설비 이상 조기탐지',
    policySignal: '제조 생산성 향상과 설비 자동진단 수요',
    driveSignal: '중소 제조현장의 저비용 예지보전 필요',
    gapSignal: '멀티센서 패턴을 경량 모델로 통합하는 현장형 공백',
    hook: '고장 나기 전 소리와 전류의 작은 변화를 잡는 후보',
  },
  {
    code: 'A05',
    field: '공공 AX',
    title: '공공문서 개인정보 마스킹·추적 워터마크 시스템',
    policySignal: '공공서비스 AI 전환과 개인정보 보호 강화',
    driveSignal: '행정문서 자동화와 데이터 공개 확대 수요',
    gapSignal: '마스킹, 열람 추적, 워터마크를 한 흐름으로 묶는 틈',
    hook: '공공데이터를 열어도 유출 경로는 남기는 후보',
  },
  {
    code: 'A06',
    field: '행정 자동화',
    title: '민원 문장 의도분류·담당부서 자동 라우팅',
    policySignal: '디지털플랫폼정부와 행정 효율화 흐름',
    driveSignal: '반복 민원 처리시간 단축 수요',
    gapSignal: '민원 의도, 법령 키워드, 담당 조직도를 함께 쓰는 공백',
    hook: '민원이 들어오는 순간 담당 경로가 정리되는 후보',
  },
  {
    code: 'A07',
    field: '의료 행정',
    title: '진료기록 요약·보험청구 코드 보조 검증',
    policySignal: '병원 업무 자동화와 디지털 헬스케어 확산',
    driveSignal: '의료기관의 행정비용 절감과 심사 오류 감소 수요',
    gapSignal: '진단 보조가 아니라 기록·청구 검증에 집중한 권리화 틈',
    hook: '의료진의 시간을 빼앗는 문서 업무를 줄이는 후보',
  },
  {
    code: 'A08',
    field: '돌봄 기술',
    title: '비접촉 생활패턴 기반 고령자 이상징후 알림',
    policySignal: '고령화 대응과 지역 돌봄 디지털화',
    driveSignal: '가정·요양기관의 비침습 모니터링 수요',
    gapSignal: '영상 노출 없이 생활 리듬 변화만 포착하는 공백 가능성',
    hook: '카메라 없이도 평소와 다른 하루를 감지하는 후보',
  },
  {
    code: 'A09',
    field: '재난 안전',
    title: '재난 신고·문자·SNS 통합 위험도 분류 엔진',
    policySignal: '재난 대응 체계의 데이터 기반 전환',
    driveSignal: '지자체와 공공기관의 실시간 상황 분류 수요',
    gapSignal: '다중 채널 정보를 하나의 위험도 지도에 묶는 틈',
    hook: '흩어진 신고를 하나의 현장 판단 화면으로 바꾸는 후보',
  },
  {
    code: 'A10',
    field: '도시 인프라',
    title: '수도관 누수·관망 이상 예측 운영 시스템',
    policySignal: '노후 인프라 관리와 스마트시티 투자 흐름',
    driveSignal: '지자체의 유지보수 비용 절감 수요',
    gapSignal: '수압, 사용량, 민원, 지형 데이터를 결합한 공백',
    hook: '물이 새기 전에 관망의 이상 신호를 잡는 후보',
  },
  {
    code: 'A11',
    field: '에너지 운영',
    title: '전기차 충전소 대기·부하 예측 배치 시스템',
    policySignal: '전기차 인프라 확충과 전력망 부담 관리',
    driveSignal: '충전사업자와 지자체의 피크 부하 제어 수요',
    gapSignal: '충전 대기, 지역 행사, 날씨, 전력요금을 함께 쓰는 틈',
    hook: '충전 대기줄과 전력 피크를 동시에 줄이는 후보',
  },
  {
    code: 'A12',
    field: '탄소 관리',
    title: '사업장 탄소배출 증빙 자동 수집·감사 추적',
    policySignal: '탄소중립과 ESG 공시 대응 강화',
    driveSignal: '중소기업의 배출량 산정·증빙 자동화 수요',
    gapSignal: '센서·영수증·운송기록을 감사 가능한 증빙으로 묶는 공백',
    hook: '탄소 계산이 아니라 증빙까지 남기는 후보',
  },
  {
    code: 'A13',
    field: '순환경제',
    title: '폐플라스틱 선별 품질 추적·등급화 시스템',
    policySignal: '순환경제와 재활용 소재 고부가가치화',
    driveSignal: '재활용 업체의 품질 균일화와 납품 신뢰 수요',
    gapSignal: '선별 결과, 오염도, 납품 등급을 연결한 권리화 틈',
    hook: '버려진 플라스틱을 거래 가능한 등급 데이터로 바꾸는 후보',
  },
  {
    code: 'A14',
    field: '농업 AX',
    title: '기상·작물 이미지 기반 병해충 위험 예측',
    policySignal: '스마트농업과 농업 데이터 전환',
    driveSignal: '농가의 조기 대응과 수확 손실 감소 수요',
    gapSignal: '지역 기상, 생육 이미지, 과거 발생 패턴을 묶는 틈',
    hook: '작물이 아프기 전 위험도를 먼저 보여주는 후보',
  },
  {
    code: 'A15',
    field: '해양 물류',
    title: '항만 체선·하역 지연 예측 스케줄러',
    policySignal: '물류 디지털화와 공급망 안정화',
    driveSignal: '항만 운영사와 운송사의 대기시간 절감 수요',
    gapSignal: '선박 입항, 장비 가동, 날씨, 화물량을 통합하는 공백',
    hook: '항구의 기다림을 비용이 아닌 예측 데이터로 바꾸는 후보',
  },
  {
    code: 'A16',
    field: '건설 AX',
    title: '건설 현장 자재 손실·탄소비용 동시 산정',
    policySignal: '건설 생산성 혁신과 탄소 관리 요구',
    driveSignal: '현장 원가 절감과 공정 투명화 수요',
    gapSignal: '자재 반입, 사용량, 폐기량, 탄소계수를 연결한 틈',
    hook: '사라진 자재와 숨은 탄소비용을 같이 잡는 후보',
  },
  {
    code: 'A17',
    field: '소상공인 AX',
    title: '소상공인 수요예측·발주량 자동 조절 시스템',
    policySignal: '소상공인 디지털 전환과 지역상권 데이터 활용',
    driveSignal: '재고 폐기와 품절을 줄이려는 현장 수요',
    gapSignal: '날씨, 행사, 상권 유동, 과거 판매를 결합한 공백',
    hook: '작은 가게도 데이터로 내일 팔릴 양을 보는 후보',
  },
  {
    code: 'A18',
    field: '교육 AX',
    title: '학습 공백 진단·개인별 문항 경로 생성',
    policySignal: 'AI 디지털교과서와 맞춤형 교육 흐름',
    driveSignal: '학교·학원의 진단평가 자동화 수요',
    gapSignal: '오답 원인, 선수개념, 다음 문항 경로를 묶는 틈',
    hook: '틀린 문제 하나로 다음 학습 길을 여는 후보',
  },
  {
    code: 'A19',
    field: '콘텐츠 IP',
    title: 'AI 생성 콘텐츠 출처·변형 이력 워터마크 추적',
    policySignal: '생성형 AI 확산과 콘텐츠 권리 보호 요구',
    driveSignal: '출판·영상·플랫폼의 저작권 분쟁 예방 수요',
    gapSignal: '원본, 변형본, 배포 경로를 이어 붙이는 권리화 틈',
    hook: '콘텐츠가 변형돼도 출처의 실마리를 남기는 후보',
  },
  {
    code: 'A20',
    field: '관광·상권',
    title: '지역 관광 혼잡·상권 동선 예측 안내 시스템',
    policySignal: '지역경제 활성화와 관광 데이터 활용',
    driveSignal: '지자체·상권의 분산 유도와 매출 개선 수요',
    gapSignal: '관광객 흐름, 교통, 날씨, 상권 매출 신호를 묶는 틈',
    hook: '사람이 몰리는 길목을 지역 매출 지도로 바꾸는 후보',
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
          <p className='eyebrow'>IP Terrain Archive</p>
          <h1>현재 보유 IP와 향후 골목특허 예상 지형</h1>
          <p className='premium-ip-lead'>
            캔히로직이 이미 확보한 출원자산과, 정책·자금·기업 추진 방향에서 새로 포착한 향후 골목특허 후보 지형을 한 화면에 정리한 아카이브입니다.
          </p>
          <div className='ip-terrain-metrics' aria-label='IP 지형 요약'>
            <span>확보한 출원자산</span>
            <span>정책·예산 신호</span>
            <span>기업 추진 방향</span>
            <span>국내 권리화 공백</span>
          </div>
        </section>

        <section className='section' aria-labelledby='premium-ip-terrain-title'>
          <PremiumPreviewFrame previewKey='patentPortfolio'>
            <div className='ip-terrain-command' id='premium-ip-terrain-title'>
              <div>
                <p className='eyebrow'>Strategic Archive</p>
                <h2>현재 자산과 미래 후보를 분리해서 본다</h2>
                <p>
                  현재 보유 IP는 이미 확보한 출원자산입니다. 향후 골목특허 후보는 현재 보유 IP에서 뻗어 나가지 않고, 정부 정책·예산 흐름·기업 사업 추진 방향·해외 특허 지형·국내 권리화 공백의 교집합에서 새로 산출합니다.
                </p>
              </div>
              <div className='ip-terrain-radar' aria-label='향후 골목특허 탐색 레이더'>
                <span>해외</span>
                <span>국내</span>
                <span>정책</span>
                <span>공백</span>
              </div>
            </div>

            <section className='ip-terrain-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Current IP Archive</p>
                <h2>현재 보유 IP 아카이브</h2>
                <p>현재 출원자산은 캔히로직이 이미 확보한 IP 발자취입니다. 신규 출원이 추가될 때마다 이 아카이브 안에 계속 누적됩니다.</p>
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

            <section className='ip-terrain-section future-terrain-section'>
              <div className='section-heading compact-heading'>
                <p className='eyebrow'>Future Alley Patent Terrain</p>
                <h2>향후 골목특허 예상 지형</h2>
                <p>
                  『AI특허사냥』의 특허망 분석, 국내 공백 확인, AI 기술골목 시뮬레이션에 정부 자금집행과 기업 추진 방향을 겹쳐 신규 후보만 선별합니다.
                </p>
              </div>

              <div className='future-engine-panel' aria-label='향후 골목특허 예상 지형 5단계 설계'>
                <div className='future-engine-core'>
                  <span>INTERSECTION</span>
                  <strong>5</strong>
                  <em>신호 교집합</em>
                </div>
                <div className='future-stage-grid'>
                  {futureTerrainStages.map((stage) => (
                    <article className='future-stage-card' key={stage.step}>
                      <span>{stage.step}</span>
                      <h3>{stage.title}</h3>
                      <p>{stage.summary}</p>
                      <div>
                        {stage.markers.map((marker) => (
                          <em key={marker}>{marker}</em>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
                <div className='future-signal-strip' aria-label='향후 후보 판별 신호'>
                  {futureRadarSignals.map((signal) => (
                    <span key={signal}>{signal}</span>
                  ))}
                </div>
              </div>

              <div className='future-candidate-heading'>
                <div>
                  <p className='eyebrow'>Candidate Map</p>
                  <h3>신규 골목특허 후보 20선</h3>
                </div>
                <p>아래 후보는 기존 보유 9개 출원자산과 겹치지 않도록 별도 선별한 미래 사냥터입니다.</p>
              </div>

              <div className='future-candidate-map' aria-label='신규 골목특허 후보 20선'>
                {futurePatentCandidates.map((candidate) => (
                  <article className='future-candidate-card' key={candidate.code}>
                    <div className='future-candidate-topline'>
                      <span>{candidate.code}</span>
                      <em>{candidate.field}</em>
                    </div>
                    <h3>{candidate.title}</h3>
                    <dl>
                      <div>
                        <dt>정책 신호</dt>
                        <dd>{candidate.policySignal}</dd>
                      </div>
                      <div>
                        <dt>예산·기업 신호</dt>
                        <dd>{candidate.driveSignal}</dd>
                      </div>
                      <div>
                        <dt>국내 공백 가능성</dt>
                        <dd>{candidate.gapSignal}</dd>
                      </div>
                    </dl>
                    <p>{candidate.hook}</p>
                  </article>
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
