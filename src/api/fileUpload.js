import axios from "axios";
import { API, baseUrl } from "@/lib/http";
import { toast } from "sonner";

export const adminLeadImageDirectory = "admin/lead/image";
export const adminBusinessImageDirectory = (business_id) => `admin/business/${business_id}/image`;
export const adminWebsiteCodeFile = (restaurant_id) => `admin/restaurant/${restaurant_id}/website-code`;


async function fileUpload(file, directory = adminLeadImageDirectory) {
    const user = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!token || !user) {
        toast.error("User not authenticated.");
        console.log("User not authenticated");
        throw new Error("User not authenticated.");
    }

    const parsedUser = JSON.parse(user);

    console.log("File to upload:", file);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("directory", directory);

    if (parsedUser?.client_id) {
        formData.append("client_id", parsedUser?.client_id);
    }

    if (parsedUser?.restaurant_id) {
        formData.append("restaurant_id", parsedUser?.restaurant_id);
    }

    const config = {
        headers: {
            "Content-Type": "multipart/form-data",
            "Authorization": `Bearer ${token}`,
        },
    };

    try {
        
        const response = await axios.post(`${baseUrl}/api/utility/file-manager`, formData, config);
        // console.log("File upload response:", response.data);

        if (response.data.status === "success") {
            toast.success("File uploaded successfully");
            return response?.data;
        } else {
            toast.error("File upload failed: " + (response.data.message || "Unknown error"));
            throw new Error("File upload failed");
        }
    } catch (error) {
        console.error("File upload error:", error);
        toast.error("File upload failed");
        throw error;
    }
}

export const deleteFileApi = async (fileId) => {
  try {
    const data = await API.delete(`/api/utility/file-manager/${fileId}`); 
    console.log("Deleted File:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error deleting file:", error);
    return error.response.data;
  }
}

export default fileUpload;

