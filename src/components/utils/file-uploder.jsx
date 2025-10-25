import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";

const FileUploader = ({
  label = "Upload Files",
  accept = "*",
  name = "files",
  onChange,
}) => {
  const [files, setFiles] = useState([]);

const handleFileChange = (e) => {
  const selectedFiles = Array.from(e.target.files);
  const newFiles = selectedFiles.map((file) => ({
    name: file.name,
    size: file.size,
    type: file.type,
    file,
    id: Math.random().toString(36).substr(2, 9),
    preview: file.type.startsWith("image/") ? URL.createObjectURL(file) : null,
  }));
  const updatedFiles = [...files, ...newFiles];
  setFiles(updatedFiles);

  // Reset input value so same file can be selected again
  e.target.value = null;

  if (onChange) {
    onChange(updatedFiles.map((f) => f.file));
  }
};


 const handleRemove = (id) => {
  const fileToRemove = files.find((f) => f.id === id);
  if (fileToRemove?.preview) {
    URL.revokeObjectURL(fileToRemove.preview);
  }

  const updated = files.filter((file) => file.id !== id);
  setFiles(updated);

  if (onChange) {
    onChange(updated.map((f) => f.file));
  }
};

  return (
    <div className="flex flex-col gap-2">
      <Label className="text-cwhite">{label}</Label>
      <Input
        id={name}
        name={name}
        type="file"
        accept={accept}
        multiple
        onChange={handleFileChange}
        className="w-full text-transparent font-medium text-sm file:cursor-pointer cursor-pointer file:border-0 h-9 file:pt-0 file:px-4 file:mr-4 file:bg-transparent file:hover:/50 file:text-muted-foreground rounded"
      />

      {files.length > 0 && (
        <div className="flex flex-wrap gap-3 p-2">
          {files.map((file) => (
            <div
              key={file.id}
              className="relative group w-24 h-24 rounded-md overflow-hidden border bg-muted/20"
            >
              {file.preview ? (
                <img
                  src={file.preview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="p-2 text-xs text-white flex flex-col justify-center h-full">
                  <span>{file.name}</span>
                  <span className="text-gray-400">
                    {(file.size / 1024).toFixed(1)} KB
                  </span>
                </div>
              )}
              <button
                onClick={() => handleRemove(file.id)}
                className="absolute cursor-pointer top-1 right-1 bg-cred text-white p-1 rounded-full hover:bg-opacity-80"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUploader;
