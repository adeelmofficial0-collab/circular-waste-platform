import { useState } from "react";
import { ImagePlus } from "lucide-react";
import { IMAGE_UPLOAD } from "../../../constants/imageUpload";

function ImageUploader({ previewUrl, error, onSelect, onClear, disabled }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleInputChange = (event) => {
    onSelect(event.target.files[0]);
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    onSelect(event.dataTransfer.files[0]);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  if (previewUrl) {
    return (
      <div>
        <img
          src={previewUrl}
          alt="Selected waste item"
          className="max-h-80 w-full rounded-2xl border border-brand-100 bg-white object-contain"
        />
        <button
          type="button"
          onClick={onClear}
          disabled={disabled}
          className="mt-3 text-sm font-medium text-red-600 hover:underline disabled:opacity-50"
        >
          Remove image
        </button>
      </div>
    );
  }

  const dragStyle = isDragging
    ? "border-brand-500 bg-brand-50"
    : "border-brand-200 bg-white hover:bg-brand-50";

  return (
    <div>
      <label
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 text-center transition-colors ${dragStyle}`}
      >
        <ImagePlus size={40} className="text-brand-600" aria-hidden="true" />
        <span className="mt-4 text-base font-semibold text-gray-900">
          Click to upload or drag and drop
        </span>
        <span className="mt-1 text-sm text-gray-500">
          JPG, PNG or WebP, up to {IMAGE_UPLOAD.maxSizeMB} MB
        </span>
        <input
          type="file"
          accept={IMAGE_UPLOAD.acceptedTypes.join(",")}
          onChange={handleInputChange}
          className="sr-only"
        />
      </label>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default ImageUploader;