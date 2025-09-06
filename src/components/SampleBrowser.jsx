import { useEffect, useState } from "react";

export default function SampleBrowser({ onSelect, onCancel }) {
  const [samples, setSamples] = useState([]);

  useEffect(() => {
    fetch("/training_index.json")
      .then((res) => res.json())
      .then((data) => {
        setSamples([...(data.training || []), ...(data.testing || [])]);
      })
      .catch(() => console.error("Failed to load training_index.json"));
  }, []);

  const handleSelect = async (path, idx) => {
    const response = await fetch(path);
    const blob = await response.blob();
    const file = new File([blob], `sample-${idx}.jpg`, { type: blob.type });
    onSelect(file);
    if (onCancel) onCancel(); // hide sample images after selection
  };

  return (
    <div className="flex flex-col items-center gap-2 w-full">
      {/* Responsive grid: 
          - 2 columns on small screens
          - 3 columns on medium screens
          - 4 columns on large screens
          - 5 columns on xl screens */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 w-full">
        {samples.map((path, idx) => (
          <img
            key={idx}
            src={path}
            alt="sample"
            className="w-full h-32 object-cover rounded-lg cursor-pointer border hover:scale-105 transition"
            onClick={() => handleSelect(path, idx)}
          />
        ))}
      </div>
    </div>
  );
}
