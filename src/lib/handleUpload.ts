import { imagekit } from "./imageKit";

export const handleUpload = async (file: File) => {
  try {
    const result = await imagekit.upload({
      file,             
      fileName: file.name,
    });
    return result.url;
  } catch (err) {
    console.error("Upload error:", err);
    return null;
  }
};