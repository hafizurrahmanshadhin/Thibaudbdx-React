// src/utils/fileHelpers.js

// Get actual MIME type from extension
export function getMimeType(fileName) {
  const ext = fileName.split(".").pop().toLowerCase();
  const types = {
    pdf: "application/pdf",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    doc: "application/msword",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    txt: "text/plain",
  };
  return types[ext] || "unknown";
}

// Convert MIME type to category (document/image)
function getFileCategory(mime) {
  if (mime === "application/pdf" || mime.startsWith("application/")) {
    return "document";
  }
  if (mime.startsWith("image/")) {
    return "image";
  }
  return "unknown";
}

// Document size
export function documentSize(item) {
  const sizeInBytes = item?.file_size ? parseInt(item.file_size, 10) : NaN;

  if (isNaN(sizeInBytes)) return "Unknown";

  const units = ["B", "KB", "MB", "GB", "TB", "PB", "EB"];
  let index = 0;
  let size = sizeInBytes;

  while (size >= 1024 && index < units.length - 1) {
    size /= 1024;
    index++;
  }

  return `${size.toFixed(2)} ${units[index]}`;
}

// Main transformer
export function transformFileData(inputData) {
  if (!inputData) return [];
  return inputData.map((item) => {
    const urlParts = item.file.split("/");
    const fileName = decodeURIComponent(urlParts[urlParts.length - 1]);

    const mimeType = getMimeType(fileName);
    const fileType = getFileCategory(mimeType);

    const uploadDate = new Date(item.created_at).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const fileSize = documentSize(item);

    return {
      id: item.id,
      fileName,
      fileType, // Now: "document" or "image"
      uploadDate,
      fileSize: fileSize,
      file: item.file,
    };
  });
}
