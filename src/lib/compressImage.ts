const MAX_FILE_SIZE = 800 * 1024;
const MAX_DIMENSION = 1280;

function canvasToWebp(canvas: HTMLCanvasElement, quality: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error("Trình duyệt không thể xử lý ảnh này."));
        return;
      }
      if (blob.type !== "image/webp") {
        reject(new Error("Trình duyệt không hỗ trợ nén ảnh WebP."));
        return;
      }
      resolve(blob);
    }, "image/webp", quality);
  });
}

export async function compressImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Vui lòng chọn một tệp hình ảnh hợp lệ.");
  }

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("Không thể đọc ảnh này. Hãy thử chọn ảnh JPG, PNG, WebP hoặc AVIF.");
  }

  try {
    const initialScale = Math.min(1, MAX_DIMENSION / bitmap.width, MAX_DIMENSION / bitmap.height);
    let width = Math.max(1, Math.round(bitmap.width * initialScale));
    let height = Math.max(1, Math.round(bitmap.height * initialScale));

    if (file.size < MAX_FILE_SIZE && initialScale === 1) return file;

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Trình duyệt không thể xử lý ảnh này.");
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    for (let resizeAttempt = 0; resizeAttempt < 32; resizeAttempt += 1) {
      canvas.width = width;
      canvas.height = height;
      context.clearRect(0, 0, width, height);
      context.drawImage(bitmap, 0, 0, width, height);

      for (let qualityStep = 8; qualityStep >= 3; qualityStep -= 1) {
        const blob = await canvasToWebp(canvas, qualityStep / 10);
        if (blob.size < MAX_FILE_SIZE) {
          const outputName = `${file.name.replace(/\.[^.]+$/, "") || "image"}.webp`;
          return new File([blob], outputName, {
            type: "image/webp",
            lastModified: file.lastModified,
          });
        }
      }

      width = Math.max(1, Math.floor(width * 0.85));
      height = Math.max(1, Math.floor(height * 0.85));
    }

    throw new Error("Không thể nén ảnh xuống dưới 800 KB. Vui lòng chọn ảnh khác.");
  } finally {
    bitmap.close();
  }
}
