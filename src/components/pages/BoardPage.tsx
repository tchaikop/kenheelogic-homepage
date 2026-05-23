import { boardIntro, boardRows, boardRules, boardTabs } from '../../data/board';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

export function BoardPage() {
  return (
    <div className="page-shell premium-ip-page board-page" id="top">
      <Header />
      <main>
        <section className="section board-page-compact-hero">
          <BackToPreviousLink fallbackHref="/#board" className="premium-ip-back-link" />
          <p className="eyebrow">{boardIntro.eyebrow}</p>
          <h1>{boardIntro.title}</h1>
          <p>{boardIntro.description}</p>
        </section>

        <section className="section board-table-section" aria-labelledby="board-list-title">
          <div className="board-panel">
            <div className="board-table-top">
              <div>
                <p className="eyebrow">Board</p>
                <h2 id="board-list-title">게시글 목록</h2>
              </div>
              <a className="board-write-button" href="/login">글쓰기</a>
            </div>

            <div className="board-tab-row" aria-label="게시판 분류">
              {boardTabs.map((tab, index) => (
                <button className={index === 0 ? 'active' : ''} type="button" key={tab}>{tab}</button>
              ))}
            </div>

            <div className="board-table-wrap">
              <table className="board-table">
                <thead>
                  <tr>
                    <th>번호</th>
                    <th>구분</th>
                    <th>제목</th>
                    <th>작성자</th>
                    <th>작성일</th>
                    <th>조회</th>
                    <th>상태</th>
                    <th>열람</th>
                  </tr>
                </thead>
                <tbody>
                  {boardRows.map((row) => (
                    <tr key={row.id}>
                      <td className="board-no">{row.no}</td>
                      <td>{row.type}</td>
                      <td className="board-title-cell">
                        <a href={`/board/${row.id}`}>{row.title}</a>
                        <span>{row.summary}</span>
                      </td>
                      <td>{row.author}</td>
                      <td>{row.date}</td>
                      <td>{row.views}</td>
                      <td><em>{row.status}</em></td>
                      <td>
                        <a className="board-read-link" href={`/board/${row.id}`}>열람</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="board-rule-strip" aria-label="게시판 운영 원칙">
              <span>{boardRules.publicRead}</span>
              <span>{boardRules.memberWrite}</span>
              <span>{boardRules.privateReply}</span>
            </div>

            <div className="board-bottom-actions">
              <a className="board-write-button" href="/login">로그인 후 글쓰기</a>
              <BackToPreviousLink fallbackHref="/#board" className="premium-ip-bottom-link">이전 화면으로 돌아가기 →</BackToPreviousLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
