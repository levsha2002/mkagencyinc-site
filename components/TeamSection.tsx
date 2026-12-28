import { getDict } from '@/lib/dictionaries';
import { displayRole, team } from '@/lib/team-data';
import TeamNav from '@/components/TeamNav';
import TeamPhoto from '@/components/TeamPhoto';

export default function TeamSection({ lang }: { lang: string }) {
  const t = getDict(lang).team;

  return (
    <section className="team-body" id="team">
      <div className="container">
        <p className="kicker">{t.previewKicker}</p>
        <h2>{t.previewTitle}</h2>
      </div>
      <div className="container team-layout">
        <TeamNav members={team} />
        <div className="team-grid">
          {team.map((m) => (
            <div key={m.slug} id={m.slug} className="agent-card">
              <TeamPhoto name={m.name} photo={m.photo} alt={m.name} width={140} height={175} sizes="(max-width: 560px) 100vw, 140px" className="agent-photo" />
              <div className="agent-info">
                <h3>{m.name}</h3>
                <p className="agent-role">{displayRole(m.role, lang)}</p>
                {m.quote && <blockquote className="agent-quote">&ldquo;{m.quote}&rdquo;</blockquote>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
