"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

const HQ = "https://kenheelogic.com";
const GOLD = "https://kenheelogic-gold.tchaikop.chatgpt.site/";
const GOLD_DEVICE_IMAGE = `${GOLD}assets/product/kenheelogic-gold-nonstandard-measurement-v2.png`;
const CNTTECH = "https://cntt.co.kr/";
const YOUTUBE = "https://www.youtube.com/embed/Uu2ScnhCSFY?autoplay=1";
const HQ_LINKS = {
  strategy: `${HQ}/premium/alley-patent-strategy`,
  network: `${HQ}/platform/ip-strategy`,
  portfolio: `${HQ}/premium/ip-portfolio`,
  specification: `${HQ}/premium/specification-platform-concept`,
  gold: `${HQ}/cases/gold-ip-commercialization`,
};
const PUBLIC_ASSET_LINKS: Record<string,string> = {
  "public-network": HQ_LINKS.network,
  "public-specification": HQ_LINKS.specification,
  "public-gold-1": GOLD,
  "public-gold-2": GOLD,
};

type PatentAsset =
  | { id: string; visibility: "public"; number: string; title: string; category: string }
  | { id: string; visibility: "protected" };

const patents: PatentAsset[] = [
  { id: "public-network", visibility: "public", number: "10-2026-0095263", title: "특허망 분석 플랫폼", category: "특허망 분석" },
  { id: "public-specification", visibility: "public", number: "10-2026-0020536", title: "지능형 특허 명세서 자동생성", category: "특허 자동화" },
  { id: "public-gold-1", visibility: "public", number: "10-2026-0017475", title: "휴대용 금 순도 판별 장치", category: "금 감별 기술" },
  { id: "public-gold-2", visibility: "public", number: "10-2026-0117897", title: "비정형 금거래품 현장형 1차 감별 시스템", category: "금 감별 기술" },
  { id: "protected-01", visibility: "protected" },
  { id: "protected-02", visibility: "protected" },
  { id: "protected-03", visibility: "protected" },
  { id: "protected-04", visibility: "protected" },
  { id: "protected-05", visibility: "protected" },
];

const demoStages = [
  "산업문제 입력",
  "글로벌 특허 수집",
  "특허군 정규화",
  "권리밀도 분석",
  "국내 공백 탐색",
  "후속 IP 후보 도출",
];

type CardSection = { heading: string; text: string };
const methodDetails: Record<string, CardSection[]> = {
  "문제 발견": [{ heading: "분석 출발점", text: "현장 불편, 시장의 반복 손실, 정책 변화와 기술 전환을 관찰해 해결해야 할 산업문제를 한 문장으로 정의합니다." }, { heading: "연구 기준", text: "문제의 빈도·비용·대체수단·구매주체를 확인해 특허와 사업으로 전환할 가치가 있는지 선별합니다." }],
  "특허망 분석": [{ heading: "분석 구조", text: "국내외 선행특허를 특허군, 관할국, IPC·CPC와 핵심 기능별로 정규화해 권리밀도를 비교합니다." }, { heading: "찾는 결과", text: "경쟁이 집중된 영역과 국내 권리가 비어 있는 영역을 구분해 진입 가능한 후보를 도출합니다." }],
  "권리화 설계": [{ heading: "핵심 권리", text: "후보 기술의 필수 구성과 차별 구성을 나누고 독립항·종속항·후속 출원으로 이어질 권리 구조를 설계합니다." }, { heading: "방어 구조", text: "대체 방식과 회피 가능성을 검토해 하나의 아이디어가 아니라 연속된 특허망으로 확장합니다." }],
  "명세서 구조": [{ heading: "문서 전환", text: "기술분야, 배경기술, 해결과제, 해결수단, 효과와 실시형태를 일관된 발명 구조로 정리합니다." }, { heading: "검증 단계", text: "청구항 근거, 용어 일치, 기재요건과 선행기술 차별성을 반복 점검해 출원 문서의 방향을 만듭니다." }],
  "사업화 실행": [{ heading: "실행 순서", text: "출원 이후 공모·MVP·현장 실증·투자 검토를 단계별 증거로 축적합니다." }, { heading: "수익화 경로", text: "직접 사업화뿐 아니라 기술이전, 라이선스와 기업 제안 가능성을 함께 검토합니다." }],
};
const specificationDetails: Record<string, CardSection[]> = {
  "선별 IP 후보군": [{ heading: "입력 조건", text: "특허망 분석에서 권리 공백과 시장 신호가 함께 확인된 후보만 문서화 대상으로 넘깁니다." }, { heading: "선별 목적", text: "모든 아이디어를 생성하지 않고 출원 가능성과 사업 연결성이 높은 후보에 자원을 집중합니다." }],
  "IPC/CPC 인식": [{ heading: "기술분야 판별", text: "후보의 기능과 구성요소를 특허분류 체계와 연결해 적합한 검색 범위와 명세서 표현을 정합니다." }, { heading: "분류 활용", text: "유사 특허군과 심사 관점을 빠르게 좁혀 다음 검증 단계의 기준을 만듭니다." }],
  "동적 품질 점수": [{ heading: "평가 항목", text: "신규성 가능성, 차별 구성, 설명 충실도, 권리범위와 사업 적합성을 기술분야에 맞게 가중 평가합니다." }, { heading: "판단 방식", text: "점수는 출원 결정을 대신하지 않고 보완이 필요한 부분을 찾아내는 품질 관리 지표로 사용합니다." }],
  "생성·검증 루프": [{ heading: "반복 생성", text: "초안 생성 후 용어, 구성요소 관계, 청구항 근거와 설명의 일관성을 다시 검증합니다." }, { heading: "종료 기준", text: "검증 결과가 기준에 미달하면 수정하고, 승인 가능한 구조가 될 때까지 반복합니다." }],
  "회피설계": [{ heading: "대체구성 검토", text: "경쟁 특허의 필수 요소와 다른 구현 경로를 비교해 침해 위험을 줄일 대안을 찾습니다." }, { heading: "후속 IP", text: "대체구성 자체가 새로운 권리 후보가 되는지도 함께 검토합니다." }],
  "보안·승인": [{ heading: "정보 보호", text: "공개 가능한 설명과 내부 발명정보를 분리하고 승인 전 원문이 외부에 노출되지 않도록 관리합니다." }, { heading: "사람의 승인", text: "AI 초안은 최종 결과가 아니며 발명자와 전문가의 확인을 거쳐 다음 단계로 이동합니다." }],
  "출원 문서 구조": [{ heading: "최종 구성", text: "발명의 명칭, 기술분야, 배경기술, 해결과제, 해결수단, 효과, 도면과 실시형태를 하나의 구조로 연결합니다." }, { heading: "출원 준비", text: "청구항 방향과 확인사항을 정리해 전문가 검토와 전자출원 준비자료로 전환합니다." }],
};
const assetDetails: Record<string, CardSection[]> = {
  "public-network": [{ heading: "연구소에서의 역할", text: "산업문제와 글로벌 특허망을 연결해 국내 권리 공백과 후속 IP 후보를 구조화하는 핵심 분석 자산입니다." }, { heading: "사업 연결", text: "분석 결과를 명세서 자동화와 다음 사업화 후보 선정의 입력값으로 사용합니다." }],
  "public-specification": [{ heading: "연구소에서의 역할", text: "선별된 IP 후보를 기술분야별 기준과 검증 루프로 명세서 초안과 청구항 방향으로 전환합니다." }, { heading: "사업 연결", text: "특허망 분석 이후 실제 출원 준비까지 이어지는 문서화 기반을 만듭니다." }],
  "public-gold-1": [{ heading: "권리화 출발점", text: "휴대 가능한 방식으로 금제품을 현장에서 예비 판별하는 초기 기술축을 형성합니다." }, { heading: "확장 방향", text: "측정 대상과 현장 사용 조건을 확장한 후속 금 감별 특허와 MVP의 기반이 됩니다." }],
  "public-gold-2": [{ heading: "후속 권리화", text: "비정형 금거래품을 현장에서 1차 선별하는 시스템 구조로 사업화 범위를 확장합니다." }, { heading: "현재 단계", text: "모두의 창업 아이디어 심사 성과를 바탕으로 MVP 제작과 현장 실증을 준비합니다." }],
};
const protectedAssetStages: CardSection[][] = [
  [{ heading: "현재 관리 단계", text: "선행기술과 권리 공백을 검토하는 보호 자산입니다." }, { heading: "공개 원칙", text: "기술명과 출원번호는 공개 승인 전까지 외부 코드와 화면에 제공하지 않습니다." }],
  [{ heading: "현재 관리 단계", text: "핵심 구성과 후속 권리 범위를 설계하는 보호 자산입니다." }, { heading: "다음 판단", text: "시장성 및 회피설계 검토를 거쳐 사업화 후보 편입 여부를 결정합니다." }],
  [{ heading: "현재 관리 단계", text: "명세서 구조와 청구항 방향을 검증하는 보호 자산입니다." }, { heading: "품질 관리", text: "기재요건, 용어 일치와 선행기술 차별성을 점검합니다." }],
  [{ heading: "현재 관리 단계", text: "MVP와 현장 검증 가능성을 평가하는 보호 자산입니다." }, { heading: "사업 기준", text: "구매주체, 검증비용과 실행 가능성을 함께 검토합니다." }],
  [{ heading: "현재 관리 단계", text: "투자·기술이전·라이선스 경로를 검토하는 보호 자산입니다." }, { heading: "포트폴리오 연결", text: "단일 특허가 아니라 후속 IP와 사업 파이프라인의 연결성을 평가합니다." }],
];

type GuideStep = readonly [string, string, string?];
const guide: readonly GuideStep[] = [
  ["hero", "디지털 연구소에서 미래 전략을 시작합니다."],
  ["brief", "연구소와 연결된 캔히로직 본사의 실제 플랫폼을 안내합니다.", ".brief-grid a"],
  ["people", "연구소와 캔히로직의 역할을 연결합니다."],
  ["method", "산업문제를 전략 IP로 바꾸는 연구 방법입니다.", ".method-step"],
  ["network", "실제 플랫폼형 특허망 분석 공개 데모를 자동 실행합니다.", ".demo-hotspot"],
  ["spec", "명세서 자동생성 엔진이 권리화 구조를 만듭니다.", ".spec-flow span"],
  ["assets", "특허망 분석 플랫폼 출원자산과 실제 화면을 살펴봅니다.", ".public-asset:nth-of-type(1)"],
  ["assets", "명세서 자동생성 출원자산과 실제 화면을 살펴봅니다.", ".public-asset:nth-of-type(2)"],
  ["assets", "공개된 금 감별 출원자산과 사업화 화면을 살펴봅니다.", ".public-asset:nth-of-type(4)"],
  ["gold", "첫 번째 사업화 성과, KENHEELOGIC GOLD입니다."],
  ["award", "모두의 창업 아이디어 심사 1위가 첫 외부 성과입니다."],
  ["future", "첫 성과를 넘어 다음 전략 IP를 준비합니다.", ".roadmap article"],
  ["future", "연구소 안내를 마쳤습니다. 캔히로직 본사를 방문할 수 있습니다.", ".hq-bottom"],
];

type LogicProfile = { label:string; inputs:string[]; process:string[]; outputs:string[]; note:string; kind:string };
const logicProfiles: Record<string, LogicProfile> = {
  "문제 발견": { label:"산업문제 정의", inputs:["현장 반복 손실","정책·예산 변화","산업 전환 수요"], process:["문제 빈도 확인","대체수단 조사","구매주체 특정"], outputs:["한 문장 문제정의","분석 범위","연구 우선순위"], note:"아이디어가 아니라 반복되는 산업 병목을 출발점으로 삼습니다.", kind:"signals" },
  "특허망 분석": { label:"정책–특허 불균형 탐색", inputs:["USPTO·EPO·CNIPA","Google Patents·Lens","KIPRIS 국내문헌"], process:["패밀리 정규화","대표청구항 추출","특허밀도·5축 매트릭스"], outputs:["국내 권리 공백","회피설계 후보","후속 IP 후보군"], note:"해외 공개기술 자체가 아니라 국내에서 비어 있는 응용·결합·제어 방식을 찾습니다.", kind:"network" },
  "권리화 설계": { label:"후보 랭킹·포트폴리오", inputs:["청구항 충돌 위험","한국 적용 공백","정책·발주·기업 신호"], process:["후보 중복 제거","출원가치 점수화","핵심·보완·우회차단 분류"], outputs:["상위 후보 추천","독립항 방향","후속 출원 구조"], note:"하나의 아이디어를 넓은 독립항과 실시예별 종속항, 후속 IP로 계층화합니다.", kind:"matrix" },
  "명세서 구조": { label:"등록가능성 기반 문서화", inputs:["선택 후보 구조","선행기술 분석","구성요소 관계"], process:["청구항 트리","전역 심볼 테이블","RQI·보정위험 점검"], outputs:["명세서 구조 JSON","DOCX·PDF","보정 근거 리포트"], note:"기술문제부터 실시예까지 같은 용어와 구성관계가 유지되는지 검증합니다.", kind:"document" },
  "사업화 실행": { label:"출원 직후 실행", inputs:["출원번호·출원일","공개 가능 정보","타깃 기업군"], process:["기술가치 언어화","기업 제안자료","공모·MVP·실증"], outputs:["비기밀 1페이지","라이선싱·양도안","기술거래 패키지"], note:"등록을 기다리지 않고 출원번호 확보 시점부터 협상과 검증 자료를 준비합니다.", kind:"market" },
  "선별 IP 후보군": { label:"후보 승인 게이트", inputs:["특허 공백 후보","후보 중복도","정책·시장 근거"], process:["후보 ID 부여","핵심·보완·우회차단 분류","사용자 승인 대기"], outputs:["명세서 생성 대상","보류 후보","재분석 후보"], note:"전체 아이디어를 자동 작성하지 않고, 근거가 축적된 후보만 명세서 단계로 넘깁니다.", kind:"gate" },
  "IPC/CPC 인식": { label:"검색 범위 구조화", inputs:["기술문제·효과","구성요소·동의어","산업 적용환경"], process:["IPC/CPC 후보 생성","키워드 검색식 결합","국가별 분류 교차검증"], outputs:["분류 후보군","검색식 버전","검토 대상 문헌군"], note:"분류코드는 결론이 아니라 검색 누락을 줄이고 유사 특허군을 묶는 탐색 기준입니다.", kind:"taxonomy" },
  "동적 품질 점수": { label:"후보별 출원가치 평가", inputs:["청구항 충돌도","한국 적용 공백","기술거래 가능성"], process:["분야별 가중치 적용","근거원장 연결","점수와 위험 동시 표시"], outputs:["후보 점수표","추천 리포트","승인 검토사항"], note:"점수는 출원 결정을 대신하지 않으며, 근거와 위험을 함께 확인하는 우선순위 도구입니다.", kind:"score" },
  "생성·검증 루프": { label:"초안–검증–보정 순환", inputs:["청구항 트리","전역 심볼 테이블","상세한 설명 매핑"], process:["독립·종속항 생성","명확성·뒷받침도 검증","보정안 생성 후 재검증"], outputs:["수정 이력","검증 통과 항목","조건부 보정안"], note:"한 번 생성하고 끝내지 않고, 검증 결과가 다시 생성 입력으로 돌아갑니다.", kind:"loop" },
  "회피설계": { label:"청구항 경계 밖 대안", inputs:["선행특허 필수요소","충돌 가능 청구항","대체 구성·제어 흐름"], process:["요소별 충돌 비교","대체 구현 탐색","우회차단 후보 분리"], outputs:["대체 구성안","비침해 검토점","후속 IP 후보"], note:"단순 문구 변경이 아니라 필수 구성요소와 작동관계의 차이를 기준으로 검토합니다.", kind:"boundary" },
  "보안·승인": { label:"공개 범위 통제", inputs:["명세서·출원자료","공개 가능 정보","NDA 필요 정보"], process:["발명명·청구항 마스킹","비기밀 정보 분류","사람의 공개 승인"], outputs:["공개 기술요약서","NDA 검토 묶음","승인 기록"], note:"AI가 공개 범위를 확정하지 않으며, 공개 전 반드시 승인 게이트를 거칩니다.", kind:"security" },
  "출원 문서 구조": { label:"최종 명세서 패키지", inputs:["승인된 청구항","용어·도면부호","실시예와 효과"], process:["기술분야·배경기술","과제·해결수단·효과","도면설명·구체내용 동기화"], outputs:["최종 DOCX·PDF","구조 JSON","근거·보정 리포트"], note:"각 문서 항목이 청구항을 뒷받침하도록 하나의 구조화 패키지로 묶습니다.", kind:"package" },
  "금 감별기": { label:"첫 번째 사업화 트랙", inputs:["금 유통 현장 위험","공개 출원특허 2건","아이디어 심사 1위"], process:["펜형 MVP 제작","비파괴 예비 선별","현장 실증 설계"], outputs:["거래보류 판단 지원","국내 권리화","투자·시장 검증자료"], note:"금 순도를 확정하는 장치가 아니라 이상신호를 찾아 현장의 1차 판단을 돕는 사업입니다.", kind:"gold" },
  "두 번째 사업화": { label:"출원자산 선별 트랙", inputs:["보호 출원자산군","시장 수요·구매주체","MVP 실행비용"], process:["시장성·실행성 비교","회피설계·권리범위 점검","투자금에 따른 동시진행 판단"], outputs:["차기 사업 후보","실증 계획","권리화·사업화 일정"], note:"보호 자산의 제목을 공개하지 않고, 실제 실행 가능성과 시장 근거로 다음 사업을 선정합니다.", kind:"next" },
  "글로벌 IP 파이프라인": { label:"7단계 수익화 확장", inputs:["글로벌 특허 레이더","KIPRIS 국내 공백","정책·예산·기업 수요"], process:["4년 기술골목 예측","명세서·특허출원","기술평가·기업접근"], outputs:["전자책·홍보콘텐츠","기술이전·라이선스","연속 전략 IP 사업"], note:"발굴에서 끝내지 않고 출원, 설명, 기업 접근과 수익화까지 반복 가능한 파이프라인으로 확장합니다.", kind:"global" },
};

function CardVisualization({title, meta, premium=false}:{title:string; meta?:string; premium?:boolean}) {
  const number = Math.max(0, Number(meta?.match(/(\d{2})$/)?.[1] ?? "1") - 1);
  const isAsset = meta?.includes("전략 IP 자산") || meta === "PREMIUM PROTECTED";
  const isNetwork = meta?.startsWith("PATENT ·");
  const profile = logicProfiles[title];
  const activeIndex = number;

  if (isNetwork) return <div className="card-visual network-visual" aria-label="특허망 분석 흐름도">
    <div className="mini-network"><i className="orbit o1"/><i className="orbit o2"/>{[0,1,2,3,4,5].map(n=><span className={`mini-node mn${n}`} key={n}>{n===2?"GAP":n<3?"KR":"GL"}</span>)}<b>후속 IP</b></div>
    <div className="visual-metrics"><span><b>1,248</b>문헌 정규화</span><span><b>86</b>유효 특허군</span><span><b>3</b>공개 예시 공백</span></div>
  </div>;

  if (isAsset) return <div className="card-visual asset-visual" aria-label="전략 IP 자산 진행도">
    <div className="asset-axis">{["문제 정의","권리화","MVP 검증","시장 연결"].map((label,i)=><span className={i<=Math.min(activeIndex+1,3)?"on":""} key={label}><i>{i+1}</i><b>{label}</b></span>)}</div>
    <div className="asset-signal"><div><small>PORTFOLIO ROLE</small><b>{meta === "PREMIUM PROTECTED" ? "보호 자산 · 단계별 관리" : title}</b></div><em style={{"--fill":meta === "PREMIUM PROTECTED"?"64%":"82%"} as React.CSSProperties}/></div>
    {premium&&<div className="sensitive-strip"><span>보호 정보</span><b>기술명 · 세부 청구항 · 내부 평가값</b><small>프리미엄 공개 전까지 비식별 처리</small></div>}
  </div>;

  if (!profile) return null;
  return <div className={`card-visual profile-visual kind-${profile.kind}`} aria-label={`${title} 실제 연구 로직`}>
    <div className="profile-heading"><span>KENHEELOGIC SOURCE LOGIC</span><b>{profile.label}</b><p>{profile.note}</p></div>
    <div className="profile-columns">
      <div><small>INPUT · 입력 근거</small>{profile.inputs.map((x,i)=><span key={x}><i>{String(i+1).padStart(2,"0")}</i>{x}</span>)}</div>
      <div className="profile-process"><small>PROCESS · 실제 처리</small>{profile.process.map((x,i)=><span key={x}><i>{i===1?"●":"→"}</i>{x}</span>)}</div>
      <div><small>OUTPUT · 단계 산출물</small>{profile.outputs.map((x,i)=><span key={x}><i>{i===profile.outputs.length-1?"✓":"+"}</i>{x}</span>)}</div>
    </div>
    <div className="profile-signature"><span>근거 연결</span><i/><b>{profile.kind==="score"?"점수 + 위험 + 근거원장":profile.kind==="security"?"공개 · NDA · 승인 분리":profile.kind==="loop"?"생성 → 검증 → 보정 → 재검증":"이전 단계 출력 → 현재 판단 → 다음 단계 입력"}</b></div>
    {premium&&<div className="sensitive-strip"><span>보호 정보</span><b>세부 가중치 · 생성 프롬프트 · 실제 후보 결과</b><small>구조는 공개하고 핵심 연구값만 보호합니다.</small></div>}
  </div>;
}

export function StrategicIpLabContent() {
  const [mode, setMode] = useState<"auto" | "manual">("auto");
  const [step, setStep] = useState(0);
  const [cursor, setCursor] = useState({ x: 72, y: 160, visible: false });
  const [video, setVideo] = useState(false);
  const [demoPhase, setDemoPhase] = useState(0);
  const [externalPreview, setExternalPreview] = useState<{url:string;title:string}|null>(null);
  const [activeCard, setActiveCard] = useState<{title:string; body:string; meta?:string; href?:string; premium?:boolean; sections?:CardSection[]}|null>(null);
  const active = guide[step] ?? guide[0];

  const goToStep = useCallback((index: number) => {
    const next = guide[index];
    if (!next) return;
    setActiveCard(null);
    const section = document.querySelector(`[data-guide="${next[0]}"]`) as HTMLElement | null;
    const candidates = next[2] ? Array.from(document.querySelectorAll(next[2])) as HTMLElement[] : [];
    const el = candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : section;
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => {
      const rect = el.getBoundingClientRect();
      setCursor({ x: Math.min(window.innerWidth - 40, rect.left + Math.min(rect.width * .72, 620)), y: Math.max(30, Math.min(window.innerHeight - 40, rect.top + Math.min(rect.height * .35, 220))), visible: true });
      el.classList.add("guide-focus");
      window.setTimeout(() => el.classList.remove("guide-focus"), 1200);
      if (next[2] && index < guide.length - 1) window.setTimeout(() => el.click(), 420);
    }, 520);
  }, []);

  useEffect(() => {
    if (mode !== "auto") return;
    goToStep(step);
    if (step >= guide.length - 1) return;
    const premium = active[0] === "network" || active[0] === "spec" || active[0] === "assets";
    const timer = window.setTimeout(() => {
      setStep(s => s + 1);
    }, active[2] ? 6500 : premium ? 2800 : 3600);
    return () => window.clearTimeout(timer);
  }, [active, goToStep, mode, step]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) setMode("manual");
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setDemoPhase(phase => (phase + 1) % demoStages.length), 900);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!externalPreview) return;
    const timer = window.setTimeout(() => setExternalPreview(null), 5200);
    return () => window.clearTimeout(timer);
  }, [externalPreview]);

  const nearestStep = useCallback(() => {
    let best = 0; let distance = Infinity;
    guide.forEach((item, index) => {
      const el = document.querySelector(`[data-guide="${item[0]}"]`);
      if (!el) return;
      const d = Math.abs(el.getBoundingClientRect().top - window.innerHeight * .3);
      if (d < distance) { best = index; distance = d; }
    });
    setStep(best); setMode("auto");
  }, []);

  const status = useMemo(() => mode === "auto"
    ? step >= guide.length - 1 ? "연구소 자동 안내를 마쳤습니다" : "연구소 안내가 2배속 자동 모드로 진행 중입니다"
    : "수동 모드로 직접 둘러보는 중입니다", [mode, step]);
  const openCard = (title:string, body:string, meta?:string, href?:string, premium=false, sections?:CardSection[]) => setActiveCard({title,body,meta,href,premium,sections});
  const openLinkedPage = (url:string,title:string) => {
    if (mode === "auto") setExternalPreview({url,title});
    else window.location.assign(url);
  };

  return (
    <main className="strategic-ip-lab-native">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Organization", name: "차이콥 전략 IP연구소", alternateName: "Tchaikop Strategic IP Lab", url: "https://tchaikop-strategic-ip-lab.tchaikop.chatgpt.site/", parentOrganization: { "@type": "Organization", name: "캔히로직", url: HQ }, description: "산업문제 발굴부터 특허망 분석, 권리화 구조 설계와 사업화 방향까지 연구하는 캔히로직 산하 사내 전략·연구조직"
      }) }} />

      <header className="topbar">
        <a className="brand" href="#top"><span>TSI</span><div><b>차이콥 전략 IP연구소</b><small>TCHAIKOP STRATEGIC IP LAB</small></div></a>
        <nav><a href="#method">연구 방법</a><a href="#assets">출원자산</a><a href="#gold">첫 성과</a></nav>
        <a className="hq-link" href={HQ}>캔히로직 본사로 돌아가기 ↗</a>
      </header>

      <section className="hero" id="top" data-guide="hero">
        <img className="hero-image" src="/assets/strategic-ip-lab/lab-building.webp" alt="구름 위에 세워진 밝은 미래형 차이콥 전략 IP연구소" />
        <div className="hero-wash" />
        <div className="hero-copy">
          <p className="eyebrow">KENHEELOGIC · STRATEGIC IP INSTITUTE</p>
          <h1>캔히로직의 미래 사업은<br/><em>이곳에서 시작됩니다.</em></h1>
          <p>산업문제를 발견하고 특허망을 분석하며 권리화 구조와 사업화 방향을 설계하는 캔히로직 산하 디지털 전략연구소입니다.</p>
          <div className="hero-actions"><button onClick={() => { setStep(0); setMode("auto"); }}>2× 자동 안내 시작</button><button className="ghost" onClick={() => setMode("manual")}>직접 둘러보기</button></div>
        </div>
        <div className="hero-index"><span>01</span><i/><small>DIGITAL INSTITUTE<br/>SEOUL · KOREA</small></div>
      </section>

      <section className="brief wrap" data-guide="brief">
        <div className="section-label"><span>RESEARCH BRIEF</span><b>01</b></div>
        <h2>산업문제에서 사업화까지,<br/>하나의 전략 IP 체계로.</h2>
        <div className="brief-grid">
          {[
            ["WHAT", "산업문제 발굴", "현장·시장·정책·기술의 병목을 발견하고 골목특허 전략으로 연결합니다.", HQ_LINKS.strategy],
            ["HOW", "특허망과 자동명세서", "특허 공백을 찾고 권리화 가능한 발명구조와 출원 문서를 설계합니다.", HQ_LINKS.network],
            ["PROOF", "실제 출원자산", "연구는 실제 출원번호가 있는 IP 자산과 다음 후보지형으로 축적됩니다.", HQ_LINKS.portfolio],
            ["OUTCOME", "캔히로직 사업화", "공모·MVP·투자·기술이전과 라이선스로 연결합니다.", HQ_LINKS.gold],
          ].map(x => <a data-external-card href={String(x[3])} onClick={(event)=>{event.preventDefault();openLinkedPage(String(x[3]),String(x[1]))}} key={String(x[0])}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p><small className="brief-link">본사 실제 페이지 보기 ↗</small></a>)}
        </div>
      </section>

      <section className="people wrap" data-guide="people">
        <div className="people-media"><img src="/assets/strategic-ip-lab/strategy-meeting.webp" alt="조상철 연구소장과 김근희 대표가 밝은 연구실에서 특허망과 사업화 전략을 논의하는 모습"/></div>
        <div className="people-copy"><p className="eyebrow">TWO ROLES · ONE DIRECTION</p><h2>연구소가 설계하고,<br/>캔히로직이 실행합니다.</h2><p className="lead">디지털 공간에서 연구목표를 정하고, 현실의 출원·공모·MVP와 시장으로 내려갑니다.</p><div className="role"><b>조상철</b><span>연구소장 · 캔히로직 CTO</span><p>특허망 분석 · 발명구조 · 전략 IP 포트폴리오</p></div><div className="role gold"><b>김근희</b><span>캔히로직 대표</span><p>사업화 · 공모 · 시제품 · 투자 및 시장 실행</p></div></div>
      </section>

      <section className="method wrap" id="method" data-guide="method">
        <div className="section-label"><span>RESEARCH METHOD</span><b>02</b></div><h2>아이디어를 기다리지 않고,<br/>구조적으로 찾아냅니다.</h2>
        <div className="method-line">{[
          ["01","문제 발견","현장과 시장에서 해결해야 할 산업문제를 찾습니다."],
          ["02","특허망 분석","선행특허와 권리밀도를 검토해 진입 가능한 공백을 찾습니다."],
          ["03","권리화 설계","차별점과 후속 기술을 하나의 특허망으로 설계합니다."],
          ["04","명세서 구조","발명구조를 명세서와 청구항 방향으로 전환합니다."],
          ["05","사업화 실행","출원·공모·MVP·기술이전과 라이선스로 연결합니다."],
        ].map((x,i)=><div className="method-step" role="button" tabIndex={0} onClick={()=>openCard(String(x[1]),String(x[2]),`RESEARCH METHOD · ${x[0]}`,undefined,false,methodDetails[String(x[1])])} key={String(x[0])}><span>{x[0]}</span><b>{x[1]}</b>{i<4&&<i>→</i>}</div>)}</div>
      </section>

      <section className="engine-section" data-guide="network">
        <div className="wrap"><div className="section-label light"><span>PATENT NETWORK ENGINE</span><b>03</b></div><div className="engine-head"><div><h2>특허망 분석 플랫폼</h2><p>산업문제를 입력하고 글로벌 특허망·국내 권리화 공백·정책과 시장 신호를 교차해 다음 IP 후보를 구조화합니다.</p></div><span className="premium-badge">PREMIUM · 2× PREVIEW ONLY</span></div>
          <div className="patent-demo demo-hotspot" role="button" tabIndex={0} onClick={()=>openCard("특허망 분석 공개 데모","공개 예시 산업문제를 입력하고 특허 수집, 정규화, 권리밀도 분석과 국내 공백 탐색을 거쳐 후속 IP 후보를 도출하는 실제 플랫폼형 자동 시연입니다.","PATENT · 10-2026-0095263",undefined,true)}>
            <div className="demo-bar"><div><i/><i/><i/><b>KENHEELOGIC · IP NETWORK LAB</b></div><span>PUBLIC DEMO DATA</span><em>2× AUTO RUN</em></div>
            <div className="demo-workspace">
              <aside className="demo-query"><span>01 · INDUSTRY PROBLEM</span><h3>분석 대상 입력</h3><div className="query-box">중소 제조현장의 비접촉 품질검사 자동화</div><button className={demoPhase===0?"active":""}>특허망 분석 시작 <i>↗</i></button><small>공개 예시 데이터로 자동 실행 중</small></aside>
              <div className="demo-network"><div className="demo-title"><span>PATENT NETWORK MAP</span><b>{demoPhase<2?"COLLECTING":demoPhase<4?"MAPPING":"GAP DETECTED"}</b></div><div className={`network-canvas phase-${demoPhase}`}><i className="beam"/>{[0,1,2,3,4,5,6,7,8].map((n)=><span className={`network-node n${n}`} key={n}><b>{n===4?"TARGET":n<4?"KR":"GL"}</b><small>{String(124+n*37).padStart(3,"0")}</small></span>)}<div className="gap-zone"><b>RIGHTS GAP</b><small>KR · LOW DENSITY</small></div></div><div className="demo-metrics"><span><b>{demoPhase>0?"1,248":"000"}</b>문헌 수집</span><span><b>{demoPhase>2?"086":"---"}</b>유효 특허군</span><span><b>{demoPhase>3?"03":"--"}</b>권리 공백</span></div></div>
              <aside className="demo-pipeline"><span>LIVE PIPELINE</span>{demoStages.map((stage,index)=><div className={index<demoPhase?"done":index===demoPhase?"active":""} key={stage}><i>{index<demoPhase?"✓":String(index+1).padStart(2,"0")}</i><p><b>{stage}</b><small>{index<demoPhase?"처리 완료":index===demoPhase?"분석 중…":"대기"}</small></p></div>)}<div className={`demo-result ${demoPhase===5?"show":""}`}><b>후속 IP 후보 3건</b><span>프리미엄 보호 결과</span></div></aside>
            </div>
            <div className="demo-foot"><span><i/> 특허망 분석 엔진이 2배속으로 자동 실행 중입니다.</span><b>프리미엄 회원 영역 · 상세 결과 보호</b></div>
          </div>
        </div>
      </section>

      <section className="spec wrap" data-guide="spec">
        <div className="section-label"><span>SPECIFICATION AUTOMATION</span><b>04</b></div><div className="spec-layout"><div><p className="patent-no">PATENT · 10-2026-0020536</p><h2>분석된 아이디어를<br/>권리화 구조로.</h2><p>기술분야별 동적 가중치 제어와 다중 에이전트 검증을 통해 명세서 초안과 청구항 방향으로 전환하는 설계 개념입니다.</p></div><div className="spec-flow protected">{["선별 IP 후보군","IPC/CPC 인식","동적 품질 점수","생성·검증 루프","회피설계","보안·승인","출원 문서 구조"].map((x,i)=><span role="button" tabIndex={0} onClick={()=>openCard(x,"프리미엄 명세서 자동생성 과정의 공개용 축약 단계입니다.",`SPECIFICATION ENGINE · ${String(i+1).padStart(2,"0")}`,undefined,true,specificationDetails[x])} key={x}><b>{String(i+1).padStart(2,"0")}</b>{x}</span>)}<div className="lock-note">PREMIUM · 2× AUTO PREVIEW</div></div></div>
      </section>

      <section className="assets wrap" id="assets" data-guide="assets">
        <div className="section-label"><span>CURRENT IP ARCHIVE</span><b>05</b></div><div className="assets-head"><h2>연구는 출원자산으로<br/>축적됩니다.</h2><p>공개가 승인된 전략 IP 자산 4건만 제목과 출원번호를 표시합니다. 나머지 자산의 기술명과 권리화 정보는 프리미엄 영역에서 보호됩니다.</p></div>
        <div className="patent-grid protected">{patents.map((p,i)=>{
          const isPublic = p.visibility === "public";
          const protectedLabel = `보호 전략 IP 자산 ${String(i-3).padStart(2,"0")}`;
          return <article role={isPublic?"button":undefined} tabIndex={isPublic?0:undefined} aria-disabled={!isPublic} onClick={isPublic?()=>openLinkedPage(PUBLIC_ASSET_LINKS[p.id],p.title):undefined} className={`patent-row-${Math.floor(i/3)} ${isPublic?"public-asset":"protected-asset"}`} key={p.id} style={{"--i":i} as React.CSSProperties}>
            <span>{isPublic?p.category:"PREMIUM PROTECTED"}</span>
            <b>{isPublic?p.title:protectedLabel}</b>
            <small>{isPublic?`출원번호 ${p.number}`:"기술명 · 출원번호 비공개"}</small>
          </article>
        })}<div className="lock-note">선택 공개 4건 · 보호 전략 IP 자산 5건</div></div>
      </section>

      <section className="gold-section" id="gold" data-guide="gold"><div className="gold-glow"/><div className="wrap gold-layout"><div><p className="eyebrow">FIRST COMMERCIALIZATION TRACK</p><h2>첫 번째 결실,<br/><em>KENHEELOGIC GOLD</em></h2><p>한국 금 유통시장의 위조·함량미달 위험에서 출발한 현장형 금제품 1차 감별 프로젝트입니다. 금 순도를 확정하는 장치가 아니라 이상신호를 찾아 거래보류 판단을 돕는 비파괴 예비 선별 기술입니다.</p><div className="progress"><span className="done">문제 발견</span><span className="done">특허출원</span><span className="now">MVP 제작</span><span>현장 실증</span><span>투자·세계시장</span></div><a href={GOLD}>KENHEELOGIC GOLD 보기 ↗</a></div><figure className="gold-product"><div className="gold-product-tag"><b>PEN-TYPE</b><span>FIELD SCREENING DEVICE</span></div><img src={GOLD_DEVICE_IMAGE} alt="펜형 캔히로직 골드 감별기로 반지와 비정형 금제품을 현장에서 측정하는 공개 제품 이미지"/><figcaption><b>KENHEELOGIC GOLD</b><span>비정형 금거래품 현장형 1차 감별 시스템</span></figcaption></figure></div></section>

      <section className="award wrap" data-guide="award"><div className="award-copy"><p className="eyebrow">FIRST EXTERNAL PROOF · 2026</p><h2>아이디어 심사<br/><em>1위</em></h2><div className="award-rule"/><p className="award-lead">「모두의 창업」 서울권역 일반·기술트랙에서 <b>CNT테크 배정기업 가운데 아이디어 심사 1위</b>를 기록했습니다.</p><div className="award-facts"><div><span>무엇이 1위인가</span><b>금 감별기 사업 아이디어의 심사 결과</b></div><div><span>어느 범위인가</span><b>서울권역 · CNT테크 배정기업</b></div><div><span>연구소의 공로</span><b>산업문제 발굴 → 특허출원 → MVP 사업화 구조 설계</b></div></div><p className="award-note">이는 대회 전체의 최종 우승을 뜻하는 표현이 아니라, 해당 배정기업군의 아이디어 심사 단계에서 받은 순위입니다. 연구소가 설계한 전략 IP가 외부 창업 심사에서 처음으로 경쟁력을 확인받은 성과입니다.</p><div className="award-actions"><button onClick={()=>setVideo(true)}>성과 영상 보기 ▶</button><a href={CNTTECH}>CNT테크 알아보기 ↗</a></div></div><div className="award-poster" onClick={()=>setVideo(true)} role="button" tabIndex={0}><img src="/assets/strategic-ip-lab/startup-poster.webp" alt="특허전략이 창업의 과녁을 맞히는 모두의 창업 성과영상 썸네일"/><span>PLAY FILM</span><div className="award-stamp"><small>SEOUL · GENERAL & TECH TRACK</small><b>CNTTECH GROUP<br/>IDEA REVIEW · No.1</b></div></div></section>

      <section className="future wrap" data-guide="future"><div className="section-label"><span>FUTURE ROADMAP</span><b>06</b></div><h2>첫 성과를 넘어,<br/>다음 전략 IP를 설계합니다.</h2><div className="roadmap">{[["NOW","금 감별기","MVP · 실증 · 국내 권리화"],["NEXT","두 번째 사업화","출원자산 중 시장성과 실행성을 평가해 선정"],["FUTURE","글로벌 IP 파이프라인","연속 발굴 · 투자 · 기술이전 · 라이선스"]].map(x=><article role="button" tabIndex={0} onClick={()=>openCard(x[1],x[2],x[0],undefined,false,logicProfiles[x[1]].outputs.map((text,index)=>({heading:["현재 근거","실행 과정","다음 산출물"][index],text})))} key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p><small>실행 구조 열어보기 ↗</small></article>)}</div><blockquote>“연구의 결과로 캔히로직의 가능성을 증명하겠습니다.<br/>차이콥 전략 IP연구소의 연구는 계속됩니다.”</blockquote><a className="hq-bottom" href={HQ}>캔히로직 본사 방문하기 ↗</a></section>

      <footer><div><b>차이콥 전략 IP연구소</b><span>TCHAIKOP STRATEGIC IP LAB</span></div><p>산업문제 발굴부터 사업화까지, 하나의 전략 IP 체계로 설계합니다.</p><a href={HQ}>KENHEELOGIC.COM</a></footer>

      <aside className={`guide-panel ${mode}`} aria-live="polite"><div><i className={mode==="auto"?"pulse":""}/><b>{status}</b><span>{mode==="auto"?`${step+1} / ${guide.length} · ${active[1]}`:"원하는 카드와 항목을 직접 선택할 수 있습니다."}</span></div>{mode==="auto"?<button onClick={()=>{setMode("manual");setActiveCard(null)}}>수동 모드 전환</button>:<button onClick={nearestStep}>자동 모드 전환</button>}</aside>
      <div className={`virtual-cursor ${cursor.visible&&mode==="auto"?"show":""}`} style={{transform:`translate3d(${cursor.x}px,${cursor.y}px,0)`}} aria-hidden="true"><span/></div>
      {externalPreview&&<div className="external-preview" role="dialog" aria-modal="true" aria-label={`${externalPreview.title} 본사 페이지 자동 안내`}><div className="external-browser"><div className="external-browser-bar"><button onClick={()=>setExternalPreview(null)} aria-label="연구소로 돌아가기">←</button><span>kenheelogic.com · {externalPreview.title}</span><b>본사 실제 페이지 자동 안내 중</b></div><div className="external-frame"><iframe src={externalPreview.url} title={`${externalPreview.title} 캔히로직 본사 페이지`} sandbox="allow-forms allow-scripts"/></div><div className="external-return"><i/>화면을 아래로 안내한 뒤 연구소로 돌아갑니다.<button onClick={()=>setExternalPreview(null)}>뒤로 가기</button></div></div></div>}
      {video&&<div className="modal" role="dialog" aria-modal="true" aria-label="모두의 창업 성과영상"><button onClick={()=>setVideo(false)} aria-label="영상 닫기">×</button><iframe src={YOUTUBE} title="모두의 창업 성과영상" allow="autoplay; encrypted-media; picture-in-picture" sandbox="allow-scripts allow-same-origin allow-presentation" allowFullScreen/></div>}
      {activeCard&&<aside className={`card-preview ${mode} ${activeCard.premium?"is-premium":"is-public"}`} aria-live="polite">
        <button onClick={()=>setActiveCard(null)} aria-label="카드 설명 닫기">×</button>
        <div className="card-preview-head"><div>{activeCard.meta&&<span>{activeCard.meta}</span>}<h3>{activeCard.title}</h3></div>{activeCard.premium&&<b className="premium-status">PREMIUM · PARTIAL PROTECTION</b>}</div>
        <div className="card-preview-window"><div className="card-preview-scroll">
          <p className="preview-summary">{activeCard.body}</p>
          <CardVisualization title={activeCard.title} meta={activeCard.meta} premium={activeCard.premium}/>
          <div className="preview-sections">{(activeCard.sections??[{heading:"연구소의 추진 방향",text:"이 단계의 분석 결과는 다음 권리화와 사업화 판단의 근거로 사용됩니다."}]).map((section,index)=><div className="preview-section" key={section.heading}><span>{String(index+1).padStart(2,"0")}</span><div><h4>{section.heading}</h4><p>{section.text}</p></div></div>)}</div>
          {activeCard.premium&&<div className="premium-explainer"><b>공개 원칙</b><p>연구의 목적과 진행 구조는 누구나 이해할 수 있게 공개합니다. 실제 후보명, 세부 가중치, 생성 기준과 권리화 판단값만 보호합니다.</p><a href={HQ_LINKS.portfolio}>본사로 연결해 프리미엄 특전 알아보기 ↗</a></div>}
        </div></div>
        {activeCard.href&&<a className="card-primary-link" href={activeCard.href}>{activeCard.premium?"본사로 연결해 프리미엄 특전 알아보기":"캔히로직 본사에서 자세히 보기"} ↗</a>}
        <small>{mode==="auto"?"자동커서가 도표와 설명을 아래로 안내한 뒤 원래 위치로 돌아갑니다.":"도표와 설명을 직접 살펴본 뒤 닫을 수 있습니다."}</small>
      </aside>}
    </main>
  );
}
