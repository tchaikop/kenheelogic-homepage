import { siteInfo } from '../../data/site';

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="KenheeLogic home">
        <span className="brand-mark">KL</span>
        <span>
          <strong>{siteInfo.brandNameKo}</strong>
          <small>{siteInfo.brandNameEn}</small>
        </span>
      </a>
      <nav className="site-nav" aria-label="주요 메뉴">
        {siteInfo.navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
