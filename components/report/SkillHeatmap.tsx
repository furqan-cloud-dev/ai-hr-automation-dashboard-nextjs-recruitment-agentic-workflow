export function SkillHeatmap({ data }: { data: any }) {
  console.log({data});
  const techSkillsMatched = data.tech_skills?.matched ?? [];
  const softSkillsMatched = data.soft_skills?.matched ?? [];
  const matched = [...techSkillsMatched, ...softSkillsMatched];

  const techSkillsMissing = data.tech_skills?.missing ?? [];
  const softSkillsMissing = data.soft_skills?.missing ?? [];
  const missing = [...techSkillsMissing, ...softSkillsMissing];

  const overallScore = data.overall_score ?? 0;

  return (
    <div className="grid grid-cols-3 gap-6">
      <SkillColumn title="Strong Match" color="green" items={matched} />
      <SkillColumn title="Missing" color="yellow" items={missing} />
      <p className="text-xl">Skills Match Overall Score: {overallScore}</p>
    </div>
  );
}

function SkillColumn({
  title,
  color,
  items
}: {
  title: string;
  color: string;
  items: string[];
}) {
  const colors: any = {
    green: "bg-green-100 text-green-700",
    yellow: "bg-yellow-100 text-yellow-700",
    gray: "bg-slate-100 text-slate-500"
  };

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <h4 className="mb-3 text-lg font-semibold">{title}</h4>
      <div className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <span
            key={i}
            className={`rounded-full px-3 py-1 text-lg ${colors[color]}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
