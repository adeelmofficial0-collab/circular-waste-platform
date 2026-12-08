import IconBadge from "../../../components/common/IconBadge";

function ResultCard({ icon, label, note, confidence }) {
  const percent = Math.round(confidence * 100);

  return (
    <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-4">
        <IconBadge icon={icon} />
        <div>
          <p className="text-sm text-gray-500">Detected category</p>
          <h2 className="text-xl font-bold text-gray-900">{label}</h2>
          {note && <p className="mt-0.5 text-xs text-gray-500">{note}</p>}
        </div>
      </div>

      <div className="mt-5">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Confidence</span>
          <span>{percent}%</span>
        </div>
        <div className="mt-1 h-2 overflow-hidden rounded-full bg-brand-100">
          <div
            className="h-full rounded-full bg-brand-600"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default ResultCard;