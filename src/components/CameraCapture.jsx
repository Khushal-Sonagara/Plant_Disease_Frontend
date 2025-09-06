import { useRef, useState, useEffect } from "react";

export default function CameraCapture({ onCapture, onCancel }) {
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);

  useEffect(() => {
    async function enableCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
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
  }, []);

  const handleCapture = () => {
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

  return (
    <div className="flex flex-col gap-2 items-center">
      <video ref={videoRef} autoPlay className="rounded-lg w-64 h-48 object-cover" />
      <div className="flex gap-2">
        <button
          className="px-4 py-2 bg-red-500 text-white rounded-lg"
          onClick={handleCapture}
        >
          Capture
        </button>
      </div>
    </div>
  );
}
