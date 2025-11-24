import React, { useState, useRef } from "react";
import FileItem from "../components/FileItem";

export default function DocumentFolder({ onBack }) {
  const [documents, setDocuments] = useState([]);
  const fileInputRef = useRef(null);

  function humanFileSize(size) {
    const i = Math.floor(Math.log(size) / Math.log(1024));
    return (
      (size / Math.pow(1024, i)).toFixed(1) * 1 +
      " " +
      ["B", "KB", "MB", "GB", "TB"][i]
    );
  }

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);

    const mapped = files.map((file) => ({
      id: Math.random().toString(36).slice(2),
      name: file.name,
      size: humanFileSize(file.size),
    }));

    setDocuments((prev) => [...mapped, ...prev]);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* BOTÃO VOLTAR */}
      <button
        onClick={onBack}
        className="mb-4 bg-gray-300 px-4 py-2 rounded-lg"
      >
        ← Voltar
      </button>

      <h1 className="text-3xl font-bold mb-4">Minha Pasta de Documentos</h1>

      <button
        onClick={() => fileInputRef.current.click()}
        className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow"
      >
        Enviar Documentos
      </button>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleUpload}
        className="hidden"
      />

      <div className="mt-5 space-y-3">
        {documents.length === 0 ? (
          <p className="text-slate-500">Nenhum documento enviado.</p>
        ) : (
          documents.map((doc) => (
            <FileItem key={doc.id} name={doc.name} size={doc.size} />
          ))
        )}
      </div>
    </div>
  );
}
