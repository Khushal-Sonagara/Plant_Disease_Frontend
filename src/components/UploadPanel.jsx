import { useState, useRef } from "react";
import CameraCapture from "./CameraCapture";
import SampleBrowser from "./SampleBrowser";

export default function UploadPanel({ onImageSelected }) {
  const [mode, setMode] = useState(null);
  const fileInputRef = useRef(null);

  const handleSelect = (file) => {
    onImageSelected(file);
    setMode(null);
  };

  const handleUploadClick = () => {
    // Open the hidden file input
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className="flex flex-col gap-3 items-center">
      {/* Buttons */}
      {!mode && (
        <>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded-lg w-48 hover:bg-blue-600 transition"
            onClick={handleUploadClick}
          >
            Upload from Device
          </button>
          <button
            className="px-4 py-2 bg-green-500 text-white rounded-lg w-48 hover:bg-green-600 transition"
            onClick={() => setMode("camera")}
          >
            Capture with Camera
          </button>
          <button
            className="px-4 py-2 bg-purple-500 text-white rounded-lg w-48 hover:bg-purple-600 transition"
            onClick={() => setMode("samples")}
          >
            Choose from Sample
          </button>
        </>
      )}

      {/* Hidden file input (always in DOM) */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={(e) => {
          if (e.target.files[0]) handleSelect(e.target.files[0]);
        }}
      />

      {/* Camera */}
      {mode === "camera" && (
        <CameraCapture onCapture={handleSelect} onCancel={() => setMode(null)} />
      )}

      {/* Sample */}
      {mode === "samples" && (
        <SampleBrowser onSelect={handleSelect} onCancel={() => setMode(null)} />
      )}
    </div>
  );
}
