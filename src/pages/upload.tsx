import { useRef } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Upload, X, Video, CheckCircle2 } from "lucide-react";
import { cn } from "../lib/utils";
import { useFileUpload } from "../hooks/useFileUpload";
import { useDragAndDrop } from "../hooks/useDragAndDrop";
import { useFilePreview } from "../hooks/useFilePreview";

export function UploadPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    file,
    uploadProgress,
    isUploading,
    error,
    uploadComplete,
    handleFileSelect,
    handleUpload,
    handleCancel,
    formatFileSize,
  } = useFileUpload();

  const { isDragging, handleDragOver, handleDragLeave, handleDrop } = useDragAndDrop({
    onFileSelect: handleFileSelect,
  });

  const videoPreviewUrl = useFilePreview(file);

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      handleFileSelect(selectedFile);
    }
  };

  const handleCancelWithReset = () => {
    handleCancel();
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Upload Video</CardTitle>
            <CardDescription>Select a video file to upload using the button or drag and drop</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Drag and Drop Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                "border-2 border-dashed rounded-lg p-8 md:p-12 transition-colors cursor-pointer",
                isDragging
                  ? "border-primary bg-primary/5"
                  : "border-muted-foreground/25 hover:border-primary/50",
                file && !isDragging && "border-primary/50"
              )}
              onClick={() => !file && fileInputRef.current?.click()}
            >
              <div className="flex flex-col items-center justify-center text-center space-y-4">
                {file ? (
                  <>
                    <Video className="size-12 text-primary" />
                    <div className="space-y-2">
                      <p className="text-lg font-medium">{file.name}</p>
                      <p className="text-sm text-muted-foreground">{formatFileSize(file.size)}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <Upload className="size-12 text-muted-foreground" />
                    <div className="space-y-2">
                      <p className="text-lg font-medium">
                        {isDragging ? "Drop your video here" : "Drag and drop your video here"}
                      </p>
                      <p className="text-sm text-muted-foreground">or click to browse</p>
                      <p className="text-xs text-muted-foreground">Maximum file size: 500MB</p>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              onChange={handleFileInputChange}
              className="hidden"
            />

            {/* Error Message */}
            {error && (
              <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md border border-destructive/20">
                {error}
              </div>
            )}

            {/* Upload Progress */}
            {isUploading && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Uploading...</span>
                  <span className="font-medium">{Math.round(uploadProgress)}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2.5">
                  <div
                    className="bg-primary h-2.5 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Success Message */}
            {uploadComplete && (
              <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30 p-3 rounded-md border border-green-200 dark:border-green-800">
                <CheckCircle2 className="size-4" />
                <span>Upload completed successfully!</span>
              </div>
            )}

            {/* Video Preview */}
            {file && videoPreviewUrl && !isUploading && !uploadComplete && (
              <div className="space-y-2">
                <p className="text-sm font-medium">Preview:</p>
                <video
                  src={videoPreviewUrl}
                  controls
                  className="w-full rounded-lg border bg-muted"
                  style={{ maxHeight: "400px" }}
                />
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              {!file ? (
                <Button onClick={() => fileInputRef.current?.click()} className="w-full sm:w-auto" size="lg">
                  <Upload className="size-4" />
                  Select Video File
                </Button>
              ) : (
                <>
                  {!isUploading && !uploadComplete && (
                    <Button onClick={handleUpload} className="w-full sm:w-auto" size="lg">
                      <Upload className="size-4" />
                      Upload Video
                    </Button>
                  )}
                  {isUploading && (
                    <Button
                      onClick={handleCancelWithReset}
                      variant="destructive"
                      className="w-full sm:w-auto"
                      size="lg"
                    >
                      <X className="size-4" />
                      Cancel Upload
                    </Button>
                  )}
                  {!isUploading && (
                    <Button
                      onClick={handleCancelWithReset}
                      variant="outline"
                      className="w-full sm:w-auto"
                      size="lg"
                    >
                      <X className="size-4" />
                      {uploadComplete ? "Upload Another" : "Clear File"}
                    </Button>
                  )}
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

