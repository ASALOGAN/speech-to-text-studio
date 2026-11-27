export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(2)} KB`;
  }

  if (bytes < 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
};

export const formatDuration = (durationSeconds: number | null): string => {
  if (durationSeconds === null) {
    return "Calculating...";
  }

  const totalSeconds = Math.floor(durationSeconds);

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }

  return `${minutes}m ${seconds}s`;
};

export const getFileExtension = (fileName: string): string => {
  const parts = fileName.split(".");

  if (parts.length < 2) {
    return "";
  }

  return parts[parts.length - 1].toLowerCase();
};

export const isAudioOrVideoFile = (file: File): boolean => {
  return file.type.startsWith("audio/") || file.type.startsWith("video/");
};

export const getDisplayFileType = (file: File): string => {
  if (file.type) {
    return file.type;
  }

  const extension = getFileExtension(file.name);

  return extension || "Unknown";
};

export const generateTranscriptFileName = (extension: "txt" | "md"): string => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");

  return `transcript-${timestamp}.${extension}`;
};
