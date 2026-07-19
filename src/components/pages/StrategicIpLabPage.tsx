const LAB_SOURCE = 'https://tchaikop-strategic-ip-lab.tchaikop.chatgpt.site';

export function StrategicIpLabPage() {
  return (
    <main className='strategic-ip-lab-page'>
      <header className='strategic-ip-lab-proxy-header'>
        <a href='/' aria-label='캔히로직 본사로 돌아가기'>← 캔히로직 본사로 돌아가기</a>
        <div>
          <b>차이콥 전략 IP연구소</b>
          <span>KENHEELOGIC · STRATEGIC IP INSTITUTE</span>
        </div>
        <span>kenheelogic.com/strategic-ip-lab</span>
      </header>
      <iframe
        src={LAB_SOURCE}
        title='차이콥 전략 IP연구소'
        loading='eager'
        allow='fullscreen; picture-in-picture'
      />
    </main>
  );
}
