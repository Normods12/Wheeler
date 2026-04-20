import { useState } from "react";
import { uploadDocument, getDocuments } from "../services/UserService";

export function useDocumentUpload() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);

  const upload = async (documentType, file) => {
    try {
      setUploading(true);
      setProgress(0);
      setError(null);

      const result = await uploadDocument(documentType, file, (progressEvent) => {
        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        setProgress(percent);
      });

      return result;
    } catch (err) {
      setError(err.message || "Failed to upload document");
      throw err;
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const fetchDocuments = async () => {
    try {
      return await getDocuments();
    } catch (err) {
      setError(err.message || "Failed to fetch documents");
      throw err;
    }
  };

  return { upload, fetchDocuments, uploading, progress, error };
}