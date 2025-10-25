import { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, X } from "lucide-react";
import { baseUrl } from "@/lib/http";
import { Button } from "../ui/button";
import { deleteFileApi } from "@/api/fileUpload";
import { toast } from "sonner";

const FileUploader = ({
  className = "",
  onUploadComplete,
  label = "Upload Files",
  accept = "image/*",
  name = "files",
  onFilesChange,
  setFiles,
  files = [],
  multiple = true,
  clientId = 1,
  restaurantId = 1,
  directory = "restaurant/1/staff/image",
  type,
}) => {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [deleting, setdeleting] = useState(false);

  useEffect(() => {
    if (files?.length > 0) {
      setUploadedFiles(files);
    }
  }, [files]);

  const handleFileChange = async (e) => {
    const selectedFiles = Array.from(e.target.files);
    const token = localStorage.getItem("token");

    const newFiles = selectedFiles.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
      file,
      preview: file.type.startsWith("image/")
        ? URL.createObjectURL(file)
        : null,
      uploaded: false,
      error: null,
    }));

    setUploading(true);

    const updatedFiles = [...files];

    for (const newFile of newFiles) {
      const formData = new FormData();
      formData.append("file", newFile.file);
      formData.append("client_id", clientId.toString());
      formData.append("restaurant_system_id", restaurantId.toString());
      formData.append("directory", directory);

      try {
        const res = await fetch(`${baseUrl}/api/utility/file-manager`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });
        console.log("Upload response:", res);
        const data = await res.json();

        if (onUploadComplete) {
          onUploadComplete(data?.data);
        }

        if (data.status === "success") {
          setUploadedFiles((prev) => [...prev, data?.data]);
          toast.success(data.message);
        } else {
          toast.error(data.message);
        }

        newFile.uploaded = true;
        newFile.file_manager_id = data?.data?.file_id || null;
        newFile.file_manager_url = data?.file_url || null;
      } catch (error) {
        newFile.error = error.message;
        toast.error(`Upload failed for ${newFile.name}: ${error.message}`);
      }

      updatedFiles.push(newFile);
    }

    onFilesChange && onFilesChange(updatedFiles);
    setUploading(false);
    e.target.value = null;
  };

  const handleRemoveImage = (id) => {
    setdeleting(true);
    deleteFileApi(id)
      .then((response) => {
        console.log("File deleted successfully:", response);
        if (response.status === "success") {
          toast.success("Image removed successfully.");
        } else {
          toast.error(response.message);
        }
        setUploadedFiles((prev) => {
          const updated = prev.filter((img) => img.file_manager_id !== id);
          return updated;
        });
        setFiles((prev) => {
          const updated = prev.filter((img) => img.file_manager_id !== id);
          return updated;
        });
        setdeleting(false);
      })
      .catch((error) => {
        console.error("Error deleting file:", error);
        toast.error("Failed to remove image. Please try again.");
        setdeleting(false);
      });
  };

  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className={`${className} flex flex-col gap-2`}>
      {type === "button" ? (
        <div>
          {uploadedFiles.length > 0 && uploadedFiles[0]?.file_manager_id && (
            <button
              type="button"
              disabled={deleting}
              onClick={() =>
                handleRemoveImage(uploadedFiles[0].file_manager_id)
              }
              className=" bg-cred mr-2 text-white p-1 cursor-pointer rounded-full hover:bg-opacity-80"
            >
              {deleting ? (
                <Loader2 className="animate-spin" size={13} />
              ) : (
                <X size={14} />
              )}
            </button>
          )}
          <Button
            isLoading={uploading}
            type="button"
            disabled={files.length >= 1 ? true : false}
            onClick={handleButtonClick}
            className="w-32"
          >
            {label}
          </Button>
          <input
            ref={fileInputRef}
            id={name}
            name={name}
            type="file"
            accept={accept}
            multiple={multiple}
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </div>
      ) : (
        <div className="space-y-2 relative">
          <Label htmlFor={name} className="text-cwhite">
            {label}
          </Label>
          <div className="realative">
            <Input
              id={name}
              name={name}
              type="file"
              accept={accept}
              placeholder="Select files"
              multiple={multiple}
              onChange={handleFileChange}
              disabled={uploading}
              className="w-full placeholder:text-white text-transparent font-medium text-sm file:cursor-pointer cursor-pointer file:border-0 h-10 file:pt-1.5 file:px-4 file:mr-4 file:bg-transparent file:text-muted-foreground rounded"
            />
            {uploading && (
              <Loader2
                size={16}
                className="absolute animate-spin z-50 bottom-2.5  left-28"
              />
            )}
          </div>
        </div>
      )}

      {type !== "button" && uploadedFiles.length > 0 && (
        <div className="flex flex-wrap gap-3 p-2">
          {uploadedFiles.map((file, val) => (
            <div
              key={val}
              className="relative group w-24 h-24 rounded-md overflow-hidden border bg-muted/20"
            >
              <img
                src={file.preview}
                alt={file.file_name}
                className="w-full h-full object-cover"
              />

              {deleting ? (
                <span className="absolute top-1 right-1 flex items-center justify-center bg-white/70 rounded-full p-1">
                  <Loader2 className="animate-spin h-4 w-4 text-gray-600" />
                </span>
              ) : (
                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => handleRemoveImage(file.file_manager_id)}
                  className="absolute top-1 right-1 bg-cred text-white p-1 rounded-full hover:bg-opacity-80"
                >
                  {deleting ? (
                    <Loader2 className="animate-spin" size={13} />
                  ) : (
                    <X size={14} />
                  )}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUploader;
