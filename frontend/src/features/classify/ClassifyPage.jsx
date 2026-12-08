import { useState } from "react";
import ImageUploader from "./components/ImageUploader";
import Button from "../../components/common/Button";
import SectionHeading from "../../components/common/SectionHeading";
import useImagePreview from "../../hooks/useImagePreview";
import { classifyImage } from "../../services/classifyService";

function ClassifyPage() {
  const { file, previewUrl, error, selectImage, clearImage } =
    useImagePreview();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleClassify = async () => {
    setIsLoading(true);
    try {
      const data = await classifyImage(file);
      setResult(data);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    clearImage();
    setResult(null);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:py-16">
      <SectionHeading
        title="Classify your waste"
        subtitle="Upload a photo and our AI will tell you what it is."
      />

      <div className="mt-10">
        <ImageUploader
          previewUrl={previewUrl}
          error={error}
          onSelect={selectImage}
          onClear={handleClear}
          disabled={isLoading}
        />

        <Button
          onClick={handleClassify}
          disabled={!file || isLoading}
          className="mt-6 w-full disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? "Classifying..." : "Classify"}
        </Button>

        {result && (
          <p className="mt-6 rounded-xl bg-white p-4 text-center text-gray-700 shadow-sm">
            Result (demo): <strong>{result.category}</strong> (
            {Math.round(result.confidence * 100)}%)
          </p>
        )}
      </div>
    </div>
  );
}

export default ClassifyPage;