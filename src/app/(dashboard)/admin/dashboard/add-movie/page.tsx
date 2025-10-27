"use client";

import { useState, useRef } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";

import {
  upload,
  ImageKitAbortError,
  ImageKitInvalidRequestError,
  ImageKitUploadNetworkError,
  ImageKitServerError,
} from "@imagekit/next";
import { formSchema } from "@/lib/zod/AddMovieZod";

type FormData = z.infer<typeof formSchema>;

const AddMovie = () => {

  const [progress, setProgress] = useState<number>(0);
  const [videoURL, setVideoURL] = useState<string | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const abortController = new AbortController();

 const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm<FormData>({
  resolver: zodResolver(formSchema),
});
   const getAuthParams = async () => {
    try {
      const res = await axios.get("/api/auth/upload-auth");
      return res.data;
    } catch (error) {
      console.error("❌ Failed to authenticate for upload:", error);
      throw new Error("Authentication request failed");
    }
  };

 
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setProgress(0);

    try {
      const { signature, expire, token, publicKey } = await getAuthParams();

      const uploadResponse = await upload({
        file,
        fileName: file.name,
        useUniqueFileName: true,
        folder: "/movies",
        signature,
        expire,
        token,
        publicKey,
        onProgress: (event) => {
          if (event.total) {
            setProgress(Math.round((event.loaded / event.total) * 100));
          }
        },
        abortSignal: abortController.signal,
      });

      console.log("✅ Upload successful:", uploadResponse);
      setVideoURL(uploadResponse.url!);

    } catch (error) {
      if (error instanceof ImageKitAbortError) {
        console.error("Upload aborted:", error.reason);
      } else if (error instanceof ImageKitInvalidRequestError) {
        console.error("Invalid request:", error.message);
      } else if (error instanceof ImageKitUploadNetworkError) {
        console.error("Network error:", error.message);
      } else if (error instanceof ImageKitServerError) {
        console.error("Server error:", error.message);
      } else {
        console.error("Unexpected upload error:", error);
      }
    } finally {
      setUploading(false);
    }
  };

 
  const onSubmit = (data: FormData) => {
    console.log("🎬 Movie form data:", data);
    console.log("📹 Uploaded video URL:", videoURL);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 max-w-md mx-auto p-6 bg-white shadow rounded-lg"
    >
      <div>
        <label className="block font-medium mb-1">Title</label>
        <input
          type="text"
          {...register("title")}
          className="w-full border p-2 rounded"
        />
        {errors.title && <p className="text-red-500">{errors.title.message}</p>}
      </div>

      <div>
        <label className="block font-medium mb-1">Description</label>
        <textarea
          {...register("description")}
          className="w-full border p-2 rounded"
        />
        {errors.description && <p className="text-red-500">{errors.description.message}</p>}
      </div>

      <div>
        <label className="block font-medium mb-1">Upload Video</label>
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={handleFileUpload}
          className="w-full"
        />
        {uploading && (
          <p className="text-sm text-gray-600 mt-1">
            Uploading... {progress.toFixed(0)}%
          </p>
        )}
        {progress > 0 && (
          <progress
            className="w-full mt-2"
            value={progress}
            max={100}
          ></progress>
        )}
        {videoURL && (
          <video
            controls
            src={videoURL}
            className="mt-3 rounded-lg w-full"
          ></video>
        )}
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
      >
        Add Movie
      </button>
    </form>
  );
};

export default AddMovie;
