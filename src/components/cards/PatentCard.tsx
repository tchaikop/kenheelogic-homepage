import type { Patent } from '../../types/patent';

const statusLabel: Record<Patent['status'], string> = {
  pending: '출원',
  drafting: '작성 단계',
};

export function PatentCard({ patent }: { patent: Patent }) {
  return (
    <article className="card patent-card">
      <div className="card-meta">
        <span>{patent.category}</span>
        <span>{statusLabel[patent.status]}</span>
      </div>
      <h3>{patent.title}</h3>
      <p className="subtitle">{patent.applicationInfo}</p>
      <p>{patent.summary}</p>
    </article>
  );
}
