import { useState } from "react";
import { validateImageFile } from "../utils/validators";

function useImagePreview() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");

  const releasePreview = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  };

  const selectImage = (selectedFile) => {
    if (!selectedFile) return;

    const validationError = validateImageFile(selectedFile);
    if (validationError) {
      setError(validationError);
      return;
    }

    releasePreview();
    setError("");
    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
  };

  const clearImage = () => {
    releasePreview();
    setFile(null);
    setPreviewUrl("");
    setError("");
  };

  return { file, previewUrl, error, selectImage, clearImage };
}

export default useImagePreview;