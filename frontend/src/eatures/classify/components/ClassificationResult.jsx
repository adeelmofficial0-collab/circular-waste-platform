import ResultCard from "./ResultCard";
import GuidanceSection from "./GuidanceSection";
import { getCategoryById } from "../../../constants/wasteCategories";
import { WASTE_GUIDANCE } from "../data/wasteGuidance";

function ClassificationResult({ result }) {
  const category = getCategoryById(result.category);
  const guidance = WASTE_GUIDANCE[result.category];

  return (
    <div className="mt-8 space-y-6">
      <ResultCard
        icon={category.icon}
        label={category.label}
        note={category.note}
        confidence={result.confidence}
      />

      <div className="space-y-6 rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
        <GuidanceSection title="How to recycle" items={guidance.recycle} />
        <GuidanceSection title="Reuse ideas" items={guidance.reuse} />
        <GuidanceSection
          title={guidance.disposal.title}
          items={guidance.disposal.steps}
        />
      </div>
    </div>
  );
}

export default ClassificationResult;