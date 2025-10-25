import { API } from "@/lib/http";

export const getAllLeads = async (page, limit, search, is_draft = 0) => {
  try {
    const data = await API.get(`/api/admin/leads`, {
      params: { page, rows: limit, search_term: search, is_draft },
    });
    return data.data;
  } catch (error) {
    console.error("Error fetching leads:", error);
    return error.response.data;
  }
}

export const getLeadById = async (leadId) => {
    try {
        const data = await API.get(`/api/admin/leads/${leadId}`);
        return data.data;
    } catch (error) {
        console.error("Error fetching lead by ID:", error);
        return error.response.data;
    }
    };

export const createLead = async (leadData) => {
  try {
    const data = await API.post(`/api/admin/leads`, leadData);
    console.log("Created Lead:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error creating lead:", error);
    return error.response.data;
  }
}

export const updateLead = async (leadId, leadData) => {
  try {
    const data = await API.put(`/api/admin/leads/${leadId}`, leadData);
    return data.data;
  } catch (error) {
    console.error("Error updating lead:", error);
    return error.response.data;
  }
}

export const deleteLeadApi = async (leadId) => {
  try {
    const data = await API.delete(`/api/admin/leads/${leadId}`);
    return data.data;
  } catch (error) {
    console.error("Error deleting lead:", error);
    return error.response.data;
  }
}



export const getLeadStatistics = async () => {
  try {
    const data = await API.get(`/api/admin/lead/statistics`);
    return data.data;
  } catch (error) {
    console.error("Error fetching lead statistics:", error);
    return error.response.data;
  }
};



export const getLeadFollowUps = async (leadId, page, limit) => {
  try {
    const data = await API.get(`/api/admin/leads/${leadId}/follow-ups`, {
      params: { page, limit },
    });
    return data.data;
  } catch (error) {
    console.error("Error fetching lead follow-ups:", error);
    return error.response.data;
  }
}


export const addLeadFollowUp = async (followUpData) => {
  try {
    const data = await API.post(`/api/admin/leads-follow-ups`, followUpData);
    return data.data;
  } catch (error) {
    console.error("Error adding lead follow up:", error);
    return error.response.data;
  }
};


export const sendToHotLead = async (leadId) => {
  try {
    const data = await API.put(`/api/admin/leads/${leadId}/move-to-hot`);
    return data.data;
  } catch (error) {
    console.error("Error sending to hot lead:", error);
    return error.response?.data || { message: "An unexpected error occurred" };
  }
};