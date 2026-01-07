"use client";

import { useState } from "react";
import axios from "axios";
import { Plus, Trash } from "lucide-react";
import toast from "react-hot-toast";

export default function Create() {
  const [title, setTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [sections, setSections] = useState([{ heading: "", content: "" }]);
  const [images, setImages] = useState([]);
  const [type, setType] = useState("manual");
  const [loading, setLoading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);

  // 🔄 Reset form after save/publish
  const resetForm = () => {
    setTitle("");
    setMetaDescription("");
    setSections([{ heading: "", content: "" }]);
    setImages([]);
    setSelectedFiles([]);
    setType("manual");
  };

  // 🖼 Upload Images
  const handleImageUploadApi = async () => {
    if (!selectedFiles.length) return [];

    try {
      const formData = new FormData();
      selectedFiles.forEach((file) => {
        formData.append("files", file);
      });

      const res = await axios.post("/api/Upload", formData);
      const imageUrls = res.data.images.map((img) => img.url);

      setImages(imageUrls);
      toast.success("Images uploaded successfully");
      return imageUrls;
    } catch (error) {
      toast.error("Image upload failed");
      return [];
    }
  };

  // 🚀 Send Blog Data
  const handleSend = async (status, uploadedImages) => {
    try {
      await axios.post("/api/Blog", {
        title,
        metaDescription,
        sections,
        images: uploadedImages,
        type,
        status,
      });

      toast.success(
        status === "published"
          ? "Blog published successfully 🎉"
          : "Draft saved successfully 📝"
      );

      resetForm(); // 🔥 clear inputs
    } catch (error) {
      toast.error("Failed to save blog");
    }
  };


  const addSection = () => {
    setSections([...sections, { heading: "", content: "" }]);
  };

  const removeSection = (index) => {
    setSections(sections.filter((_, i) => i !== index));
  };


  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    if (selectedFiles.length + files.length > 5) {
      toast.error("Maximum 5 images allowed");
      return;
    }

    setSelectedFiles([...selectedFiles, ...files]);
  };

  // 🗑 Remove image preview
  const removeImage = (index) => {
    setSelectedFiles(selectedFiles.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
          Create Blog
        </h1>
        <p className="text-sm text-gray-500">
          Create manual or AI-generated blog posts
        </p>
      </div>

      <div className="bg-white rounded-xl shadow p-4 sm:p-6 space-y-8">
        {/* BLOG TYPE */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Blog Type
          </label>
          <div className="flex gap-4">
            {["manual", "ai"].map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`px-4 py-2 rounded-lg border transition ${
                  type === t
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {t === "manual" ? "Manual" : "AI Generated"}
              </button>
            ))}
          </div>
        </div>

        {/* TITLE */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">
            Blog Title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="Enter blog title"
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* META DESCRIPTION */}
        {type === "manual" && (
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">
              Meta Description
            </label>
            <textarea
              value={metaDescription}
              onChange={(e) => setMetaDescription(e.target.value)}
              rows={3}
              maxLength={160}
              className="px-4 py-2 border rounded-lg resize-none"
            />
          </div>
        )}

        {/* SECTIONS */}
        {type === "manual" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Blog Sections</h2>
              <button
                onClick={addSection}
                className="flex items-center gap-2 text-indigo-600"
              >
                <Plus size={16} /> Add Section
              </button>
            </div>

            {sections.map((section, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <h3>Section {index + 1}</h3>
                  {sections.length > 1 && (
                    <button onClick={() => removeSection(index)}>
                      <Trash size={16} />
                    </button>
                  )}
                </div>

                <input
                  value={section.heading}
                  onChange={(e) => {
                    const copy = [...sections];
                    copy[index].heading = e.target.value;
                    setSections(copy);
                  }}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Heading"
                />

                <textarea
                  value={section.content}
                  onChange={(e) => {
                    const copy = [...sections];
                    copy[index].content = e.target.value;
                    setSections(copy);
                  }}
                  rows={4}
                  className="w-full px-4 py-2 border rounded-lg resize-none"
                  placeholder="Content"
                />
              </div>
            ))}
          </div>
        )}

        {/* IMAGE UPLOAD */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Upload Images (max 5)</h2>

          <label className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg cursor-pointer">
            <Plus size={16} />
            Upload Images
            <input
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={handleImageUpload}
            />
          </label>

          {selectedFiles.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {selectedFiles.map((file, index) => (
                <div key={index} className="relative">
                  <img
                    src={URL.createObjectURL(file)}
                    className="h-24 w-full object-cover rounded-lg border"
                  />
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute top-1 right-1 bg-black/60 text-white p-1 rounded"
                  >
                    <Trash size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-4 pt-6">
          <button
            disabled={loading}
            onClick={async () => {
              setLoading(true);
              const toastId = toast.loading("Saving draft...");
              const uploadedImages = await handleImageUploadApi();
              await handleSend("draft", uploadedImages);
              toast.dismiss(toastId);
              setLoading(false);
            }}
            className="px-6 py-2 rounded-lg bg-gray-700 text-white"
          >
            Save Draft
          </button>

          <button
            disabled={loading}
            onClick={async () => {
              setLoading(true);
              const toastId = toast.loading("Publishing blog...");
              const uploadedImages = await handleImageUploadApi();
              await handleSend("published", uploadedImages);
              toast.dismiss(toastId);
              setLoading(false);
            }}
            className="px-6 py-2 rounded-lg bg-indigo-600 text-white"
          >
            Publish
          </button>
        </div>
      </div>
    </div>
  );
}
