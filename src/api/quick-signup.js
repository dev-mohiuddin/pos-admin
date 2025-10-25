import { API } from "@/lib/http";




export const createQuickSignup = async (signupData) => {
  try {
    const data = await API.post(`/api/admin/quick-sign-ups`, signupData);

    console.log("Quick Signup Data:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error creating quick signup:", error);
    return error.response.data;
  }
};


export const getAllHotLeadFollowUps = async (clientId, page, limit) => {
  try {

    const data = await API.get(`/api/admin/client/${clientId}/follow-ups`, {
      params: { page, limit },
    });

    return data.data;
  } catch (error) {
    console.error("Error fetching hot lead follow ups:", error);
    return error.response.data;
  }
};



export const addHotLeadFollowUp = async (followUpData) => {
  try {
    const data = await API.post(`/api/admin/follow-ups`,
      followUpData
    );  
    console.log("Added Hot Lead Follow Up:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error adding hot lead follow up:", error);
    return error.response.data;
  }
};


export const addBusiness = async (businessData) => {
  try {
    const data = await API.post(`/api/admin/businesses`, businessData);
    console.log("Added Business:", data.data);

    return data.data;
  } catch (error) {
    console.error("Error adding business:", error);
    return error.response.data;
  }
}

export const updateBusiness = async (id, businessData) => {
  try {
    const data = await API.put(`/api/admin/businesses/${id}}`, businessData);
    console.log("Added Business:", data.data);

    return data.data;
  } catch (error) {
    console.error("Error adding business:", error);
    return error.response.data;
  }
}

export const addKeyContactApi = async (keyContactData) => {
  try {
    const data = await API.post(`/api/admin/key-contacts`, keyContactData);
    console.log("Added Key Contact:", data.data);

    return data.data;
  } catch (error) {
    console.error("Error adding key contact:", error);
    return error.response.data;
  }
}


export const deleteKeyContactApi = async (keyContactId) => {
  try {
    const data = await API.delete(`/api/admin/key-contacts/${keyContactId}`);
    console.log("Deleted Key Contact:", data.data);

    return data.data;
  } catch (error) {
    console.error("Error deleting key contact:", error);
    return error.response.data;
  }
}


export const addDecisionMakerApi = async (decisionMakerData) => {
  try {
    const data = await API.post(`/api/admin/decision-makers`, decisionMakerData);
    console.log("Added Decision Maker:", data.data);

    return data.data;
  } catch (error) {
    console.error("Error adding decision maker:", error);
    return error.response.data;
  }
}

export const deleteDecisionMakerApi = async (decisionMakerId) => {
  try {
    const data = await API.delete(`/api/admin/decision-makers/${decisionMakerId}`);
    console.log("Deleted Decision Maker:", data.data);

    return data.data;
  } catch (error) {
    console.error("Error deleting decision maker:", error);
    return error.response.data;
  }
}



export const getBusinessTypes = async () => {
  try {
    const data = await API.get(`/api/admin/restaurant-categories`);
    // console.log("Business Types:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error fetching business types:", error);
    return error.response.data;
  }
}

export const addBusinessType = async (businessTypeData) => {
  try {
    const data = await API.post(`/api/admin/restaurant-categories`, businessTypeData);
    // console.log("Added Business Type:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error adding business type:", error);
    return error.response.data;
  }
}

export const getBusinessSubTypes = async (businessTypeId) => {
  try {
    const data = await API.get(`/api/admin/restaurant-categories/${businessTypeId}/subcategories`);
    // console.log("Business Sub Types:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error fetching business sub types:", error);
    return error.response.data;
  }
}

export const addBusinessSubType = async (businessSubTypeData) => {
  try {
    const data = await API.post(`/api/admin/restaurant-categories`, businessSubTypeData);
    // console.log("Added Business Sub Type:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error adding business sub type:", error);
    return error.response.data;
  }
}


export const getAllMenuItems = async () => {
  try {
    const data = await API.get(`/api/restaurant/menu-items`);
    // console.log("All Menu Items:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error fetching all menu items:", error);
    return error.response.data;
  }
}

export const addMenuItemToRestaurant = async (menuItemData) => {
  try {
    const data = await API.post(`/api/restaurant/menu-access`, menuItemData);
    // console.log("Added Menu Item to Restaurant:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error adding menu item to restaurant:", error);
    return error.response.data;
  }
} 


export const createRestaurant = async (restaurantData) => {
  try {
    const data = await API.post(`/api/admin/restaurants`, restaurantData);  
    // console.log("Restaurant Data :", data.data);
    return data.data;
  } catch (error) {
    console.error("Error adding restaurant:", error);
    return error.response.data;
  }
} 


export const getAllEquipment = async () => {
  try {
    const data = await API.get(`/api/admin/equipment`);
    return data.data;
  } catch (error) {
    console.error("Error fetching equipment:", error);
    return error.response.data;
  }
};

export const addEquipment = async (equipmentData) => {
  try {
    const data = await API.post(`/api/admin/equipment`, equipmentData);
    // console.log("Added Equipment:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error adding equipment:", error);
    return error.response.data;
  }
};



export const addEquipmentToRestaurant = async (id, equipmentData) => {
  try {
    const data = await API.post(`/api/admin/restaurants/${id}/equipment`, equipmentData);
    // console.log("Equipment Added to Restaurant:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error adding equipment to restaurant:", error);
    return error.response.data;
  }
} 


export const getAllModules = async () => {
  try {
    const data = await API.get(`/api/acl/modules/`);
    return data.data;
  } catch (error) {
    console.error("Error fetching modules:", error);
    return error.response.data;
  }
};


export const addModulesToRestaurant = async (moduleData) => {
  try {
    const data = await API.post(`/api/acl/module-access`, moduleData);
    // console.log("Added Menu Item to Restaurant:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error adding modules to restaurant:", error);
    return error.response.data;
  }
}


export const setEquipmentSupplyStatus = async (id, status) => {
  try {
    const data = await API.put(`/api/admin/restaurants/${id}/supply-status`, status);

    return data.data;
  } catch (error) {
    console.error("Error changing equipment supply-status:", error);
    return error.response.data;
  }
}
