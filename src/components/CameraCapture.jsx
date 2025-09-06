import { useRef, useState, useEffect } from "react";

export default function CameraCapture({ onCapture, onCancel }) {
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [facingMode, setFacingMode] = useState("environment"); // default to back camera

  // Enable camera
  useEffect(() => {
    async function enableCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: facingMode } },
        });
        setStream(mediaStream);
        if (videoRef.current) videoRef.current.srcObject = mediaStream;
      } catch (err) {
        alert("Camera access denied or not available.");
        if (onCancel) onCancel();
      }
    }

    enableCamera();

    return () => {
      if (stream) stream.getTracks().forEach((track) => track.stop());
    };
  }, [facingMode]);

  // Capture image
  const handleCapture = () => {
    if (!videoRef.current) return;

    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0);

    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], "capture.jpg", { type: "image/jpeg" });
        onCapture(file);
        if (onCancel) onCancel(); // close camera after capture
      }
    }, "image/jpeg");
  };

  // Toggle camera
  const toggleCamera = () => {
    setFacingMode((prev) =>
      prev === "environment" ? "user" : "environment"
    );
  };

  return (
    <div className="flex flex-col gap-3 items-center">
      <video
        ref={videoRef}
        autoPlay
        className="rounded-lg w-64 h-48 object-cover border"
      />
      <div className="flex gap-2 mt-2">
        <button
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          onClick={handleCapture}
        >
          Capture
        </button>
        <button
          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
          onClick={toggleCamera}
        >
          Switch Camera
        </button>
        {onCancel && (
          <button
            className="px-4 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-400 transition"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
