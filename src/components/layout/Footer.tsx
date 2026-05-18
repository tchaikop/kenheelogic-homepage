import { contactInfo } from '../../data/contact';
import { siteInfo } from '../../data/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <strong>{siteInfo.brandNameKo}</strong>
        <p>{siteInfo.description}</p>
      </div>
      <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
    </footer>
  );
}
