const formatBullets = (bullets) => {
  if (!bullets) return [];
  return bullets.split('\n').filter(b => b.trim());
};

export function ListingSection({ title, bullets, description, keywords, isOptimized = false }) {
  const textColor = isOptimized ? 'text-green-900' : 'text-slate-600';
  const fontWeight = isOptimized ? 'font-medium' : '';
  const emptyColor = isOptimized ? 'text-green-700' : 'text-slate-400';

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold text-sm text-slate-500 mb-2">Title</h3>
        <p className={`text-sm leading-relaxed ${textColor} ${fontWeight}`}>
          {title}
        </p>
      </div>

      <div>
        <h3 className="font-semibold text-sm text-slate-500 mb-2">Bullet Points</h3>
        {formatBullets(bullets).length > 0 ? (
          <ul className={`list-disc list-inside space-y-1.5 text-sm ${textColor} ${fontWeight}`}>
            {formatBullets(bullets).map((bullet, idx) => (
              <li key={idx} className="leading-relaxed">{bullet}</li>
            ))}
          </ul>
        ) : (
          <p className={`text-sm ${emptyColor} italic`}>No bullet points available</p>
        )}
      </div>

      <div>
        <h3 className="font-semibold text-sm text-slate-500 mb-2">Description</h3>
        <p className={`text-sm leading-relaxed ${textColor} ${fontWeight}`}>
          {description}
        </p>
      </div>

      {keywords && (
        <div>
          <h3 className="font-semibold text-sm text-slate-500 mb-2">Suggested Keywords</h3>
          <p className={`text-sm ${textColor} ${fontWeight}`}>{keywords}</p>
        </div>
      )}
    </div>
  );
}