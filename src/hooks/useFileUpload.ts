import { useState, useRef, useEffect } from "react";

const MAX_FILE_SIZE = 500 * 1024 * 1024; // 500MB

export function useFileUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");
  const [uploadComplete, setUploadComplete] = useState(false);
  const uploadIntervalRef = useRef<number | null>(null);

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (uploadIntervalRef.current !== null) {
        clearInterval(uploadIntervalRef.current);
      }
    };
  }, []);

  const validateFile = (selectedFile: File): string | null => {
    if (!selectedFile.type.startsWith("video/")) {
      return "Please select a valid video file.";
    }
    if (selectedFile.size > MAX_FILE_SIZE) {
      return `File size must be less than ${MAX_FILE_SIZE / (1024 * 1024)}MB.`;
    }
    return null;
  };

  const handleFileSelect = (selectedFile: File) => {
    setError("");
    setUploadComplete(false);

    const validationError = validateFile(selectedFile);
    if (validationError) {
      setError(validationError);
      return;
    }

    setFile(selectedFile);
    setUploadProgress(0);
  };

  const handleUpload = () => {
    if (!file || isUploading) return;

    setIsUploading(true);
    setUploadProgress(0);
    setUploadComplete(false);
    setError("");

    // Simulate upload progress
    const duration = 3000; // 3 seconds
    const interval = 50; // Update every 50ms
    const increment = (100 / duration) * interval;

    uploadIntervalRef.current = window.setInterval(() => {
      setUploadProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          if (uploadIntervalRef.current !== null) {
            clearInterval(uploadIntervalRef.current);
            uploadIntervalRef.current = null;
          }
          setIsUploading(false);
          setUploadComplete(true);
          return 100;
        }
        return next;
      });
    }, interval);
  };

  const handleCancel = () => {
    if (uploadIntervalRef.current !== null) {
      clearInterval(uploadIntervalRef.current);
      uploadIntervalRef.current = null;
    }
    setIsUploading(false);
    setUploadProgress(0);
    setFile(null);
    setUploadComplete(false);
    setError("");
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  return {
    file,
    uploadProgress,
    isUploading,
    error,
    uploadComplete,
    handleFileSelect,
    handleUpload,
    handleCancel,
    formatFileSize,
  };
}

