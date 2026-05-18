import type { Patent } from '../../types/patent';

const statusLabel: Record<Patent['status'], string> = {
  registered: '등록',
  pending: '출원',
  preparing: '준비 중',
};

export function PatentCard({ patent }: { patent: Patent }) {
  return (
    <article className="card patent-card">
      <div className="card-meta">
        <span>{patent.category}</span>
        <span>{statusLabel[patent.status]}</span>
      </div>
      <h3>{patent.title}</h3>
      <p className="subtitle">{patent.registrationNumber}</p>
      <p>{patent.summary}</p>
    </article>
  );
}
