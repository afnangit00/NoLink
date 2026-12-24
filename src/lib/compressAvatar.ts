const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
const AVATAR_SIZE = 128;

export async function compressAvatarFile(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose an image file.');
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error('Image must be 5 MB or smaller.');
  }

  const bitmap = await createImageBitmap(file);

  try {
    const canvas = document.createElement('canvas');
    canvas.width = AVATAR_SIZE;
    canvas.height = AVATAR_SIZE;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Image processing is not supported in this browser.');
    }

    const scale = Math.max(AVATAR_SIZE / bitmap.width, AVATAR_SIZE / bitmap.height);
    const drawWidth = bitmap.width * scale;
    const drawHeight = bitmap.height * scale;
    const offsetX = (AVATAR_SIZE - drawWidth) / 2;
    const offsetY = (AVATAR_SIZE - drawHeight) / 2;

    ctx.drawImage(bitmap, offsetX, offsetY, drawWidth, drawHeight);

    return canvas.toDataURL('image/jpeg', 0.72);
  } finally {
    bitmap.close();
  }
}
