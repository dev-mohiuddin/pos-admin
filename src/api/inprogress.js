import { API } from "@/lib/http";

export const getAllInprogressLeads = async (page, per_page, search, is_draft = 0) => {
  try {
    const data = await API.get(`/api/admin/in-progress-leads?`, {
      params: { page, per_page, search_term: search, is_draft },
    });
    return data.data;
  } catch (error) {
    console.error("Error fetching in progress leads:", error);
    return error.response.data;
  }
}

export const getInprogressLeadStatistics = async () => {
  try {
    const data = await API.get(`/api/admin/in-progress-leads/statistics`);
    return data.data;
  } catch (error) {
    console.error("Error fetching in progress lead statistics:", error);
    return error.response.data;
  }
};


export const updateInprogressLead = async (inprogressLeadId, inprogressLeadData) => {
  try {
    const data = await API.put(`/api/admin/in-progress-leads/${inprogressLeadId}`, inprogressLeadData);
    return data.data;
  } catch (error) {
    console.error("Error updating in progress lead:", error);
    return error.response.data;
  }
}