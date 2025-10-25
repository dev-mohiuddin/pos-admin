import { API } from "@/lib/http";

export const getAllHotLeads = async (page, per_page, search, is_draft = 0) => {
  try {
    const data = await API.get(`/api/admin/hot-leads?`, {
      params: { page, per_page, search_term: search, is_draft },
    });
    return data.data;
  } catch (error) {
    console.error("Error fetching hot leads:", error);
    return error.response.data;
  }
}

export const getHotLeadById = async (hotLeadId) => {
    try {
        const data = await API.get(`/api/admin/hot-leads/${hotLeadId}`);
        return data.data;
    } catch (error) {
        console.error("Error fetching hot lead by ID:", error);
        return error.response.data;
    }
  };


export const updateHotLead = async (hotLeadId, hotLeadData) => {
  try {
    const data = await API.put(`/api/admin/hot-leads/${hotLeadId}`, hotLeadData);
    return data.data;
  } catch (error) {
    console.error("Error updating hot lead:", error);
    return error.response.data;
  }
}

export const deleteHotLeadApi = async (hotLeadId) => {
  try {
    const data = await API.delete(`/api/admin/hot-leads/${hotLeadId}`);
    return data.data;
  } catch (error) {
    console.error("Error deleting hot lead:", error);
    return error.response.data;
  }
}



export const getHotLeadStatistics = async () => {
  try {
    const data = await API.get(`/api/admin/hot-leads/statistics`);
    return data.data;
  } catch (error) {
    console.error("Error fetching hot lead statistics:", error);
    return error.response.data;
  }
};


export const getBusinessByClientId = async (clientId) => {
  try {
    const data = await API.get(`/api/admin/clients/${clientId}/businesses`);
    return data.data;
  }catch (error) {
    console.error("Error fetching businesses by client ID:", error);
    return error.response.data;
  }

};


export const getRestaurantByBusinessId = async (restaurantId) => {
  try {
    const data = await API.get(`/api/admin/businesses/${restaurantId}/restaurants`);
    return data.data;
  }catch (error) {
    console.error("Error fetching restaurants by businesses ID:", error);
    return error.response.data;
  }

};


export const onlineOrderingCredentials = async (credentials) => {
  try{
    const data = await API.post(`/api/admin/online-ordering-credentials`, credentials);
    return data.data;
  }catch (error) {
    console.error("Error fetching online ordering credentials:", error);
    return error.response.data;
  }

}


export const sendToInprogress = async (hotLeadId) => {
  try {
    const data = await API.put(`/api/admin/hot-leads/${hotLeadId}/move-to-in-progress`);
    return data.data;
  } catch (error) {
    console.error("Error sending to in progress:", error);
    return error.response?.data || { message: "An unexpected error occurred" };
  }
};