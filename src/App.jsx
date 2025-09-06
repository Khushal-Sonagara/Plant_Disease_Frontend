import React, { useState } from "react";
import UploadPanel from "./components/UploadPanel";

export default function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleImageSelected = (file) => {
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setResult(null); // reset old result
    setShowModal(false); // close modal after selection
  };

  const handlePredict = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const res = await fetch(
        "https://plant-disease-api-im3n.onrender.com/predict",
        {
          method: "POST",
          body: formData,
        }
      );
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({ error: "Prediction failed. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        🌱 Plant Disease Predictor
      </h1>

      {/* Select Image button */}
      <button
        className="mb-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        onClick={() => setShowModal(!showModal)}
      >
        Select Image
      </button>

      {/* Floating modal without dark background */}
      {showModal && (
        <div className="absolute top-24 bg-white rounded-xl shadow-lg p-6 flex flex-col gap-4 z-50">
          <h2 className="text-xl font-semibold text-center mb-2">
            Choose Image Source
          </h2>
          <UploadPanel onImageSelected={handleImageSelected} />
          <button
            className="mt-2 px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
            onClick={() => setShowModal(false)}
          >
            Cancel
          </button>
        </div>
      )}

      {/* Image box */}
      <div className="w-64 h-64 bg-white rounded-xl shadow-md flex items-center justify-center border hover:shadow-lg transition mt-4">
        {!preview ? (
          <p className="text-gray-400 font-semibold">No Image Selected</p>
        ) : (
          <img
            src={preview}
            alt="preview"
            className="w-full h-full object-cover rounded-xl"
          />
        )}
      </div>

      {/* Predict button */}
      {preview && (
        <button
          onClick={handlePredict}
          disabled={loading}
          className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50"
        >
          {loading ? "Predicting..." : "Predict Disease"}
        </button>
      )}

      {/* Prediction result */}
      {result && (
        <div className="mt-4 text-center">
          {result.error ? (
            <p className="text-red-600">{result.error}</p>
          ) : (
            <div className="p-4 bg-white shadow rounded-lg inline-block">
              <p className="text-lg">
                <span className="font-semibold">Disease:</span> {result.disease}
              </p>
              {/* <p className="text-lg">
                <span className="font-semibold">Confidence:</span>{" "}
                {(result.confidence * 100).toFixed(2)}%
              </p> */}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
