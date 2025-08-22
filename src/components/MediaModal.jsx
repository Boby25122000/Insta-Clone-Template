import React from "react";

export default function MediaModal({ mediaSrc, mediaType, onClose }) {
  if (!mediaSrc) return null;

  return (
    <div
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {mediaType === "image" ? (
        <img
          src={mediaSrc}
          alt="Zoomed"
          className="max-h-full max-w-full object-contain rounded-xl"
          onClick={(e) => e.stopPropagation()}
        />
      ) : (
        <video
          src={mediaSrc}
          controls
          autoPlay
          className="max-h-full max-w-full rounded-xl"
          onClick={(e) => e.stopPropagation()}
        />
      )}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 text-white text-3xl font-bold"
      >
        ×
      </button>
    </div>
  );
}
