import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";

export const getMyProfile = createAsyncThunk(
  "user/getUSerProfile",
  async () => {
    try {
      const response = await api.get("users/me/");
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const getUserProfile = createAsyncThunk(
  "users/getUserProfile",
  async (userId) => {
    try {
      const response = await api.get(`/users/userById/${userId}`);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const updateUserProfile = createAsyncThunk(
  "user/updateUserProfile",
  async (data) => {
    try {
      const response = await api.put("users/update-profile/", data);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const createCompany = createAsyncThunk(
  "user/createCompany",
  async (formData) => {
    try {
      const response = await api.post("company/", formData);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const updateCompany = createAsyncThunk(
  "company/id",
  async ({ id, formData }) => {
    try {
      const response = await api.put(`company/${id}`, formData);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const applyJob = createAsyncThunk(
  "user/applyJob",
  async ({ id, formData }) => {
    try {
      const response = await api.post(`job/${id}/apply/`, formData);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const uploadProfilePic = createAsyncThunk(
  "user/uploadProfilePic",
  async (formData) => {
    try {
      const response = await api.put("users/profile-image/", formData);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const getCompanies = createAsyncThunk("user/getCompany", async () => {
  try {
    const response = await api.get("company");
    if (response?.data) {
      return response.data;
    }
  } catch (error) {
    console.log("errrr is ", error);
    throw error;
  }
});

export const createJob = createAsyncThunk("user/createJob", async (data) => {
  try {
    const response = await api.post("job/", data);
    if (response?.data) {
      return response.data;
    }
  } catch (error) {
    console.log("errrr", error);
    throw error;
  }
});

export const genericSearch = createAsyncThunk(
  "users/general-search",
  async (searchData) => {
    try {
      const response = await api.post("users/general-search", searchData);
      return response.data;
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const filteredSearch = createAsyncThunk(
  "users/general-search-pagination",
  async ({ page, limit, searchData }) => {
    try {
      const response = await api.post(
        `users/general-search-pagination?page=${page}&limit=${limit}`,
        searchData
      );
      return response.data;
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const searchCompanies = createAsyncThunk(
  "company/search-companies",
  async (text) => {
    try {
      const response = await api.get(`company/search/companies?text=${text}`);
      return response.data;
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const searchInstitutes = createAsyncThunk(
  "users/search-institutes",
  async (text) => {
    try {
      const response = await api.get(`users/search-institutes?text=${text}`);
      return response.data;
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const getJobs = createAsyncThunk("user/jobs", async () => {
  try {
    const response = await api.get("job");
    if (response?.data) {
      return response.data;
    }
  } catch (error) {
    throw error;
  }
});

export const getJobsbyType = createAsyncThunk(
  "user/getJobsbyType",
  async ({ page, limit, type }) => {
    try {
      let response;
      if (page === "all" && limit === "all" && type === "all") {
        response = await api.get(`job/user?page=${page}`);
        return response.data;
      } else if (type === "All") {
        const response = await api.get(`job/user?page=${page}&limit=${limit}`);
        if (response?.data) {
          return response.data;
        }
      } else {
        const response = await api.get(
          `job/user?page=${page}&limit=${limit}&jobType=${type}`
        );
        if (response?.data) {
          return response.data;
        }
      }
    } catch (error) {
      throw error;
    }
  }
);

export const getJobById = createAsyncThunk("job/jobId", async (jobId) => {
  try {
    console.log("Inside job by id and job id is ", jobId);
    const response = await api.get(`job/${jobId}`);
    if (response?.data) {
      return response.data;
    }
  } catch (error) {
    throw error;
  }
});

export const getUserJobs = createAsyncThunk("user/createdjobs", async () => {
  try {
    const response = await api.get("job/user");
    if (response?.data) {
      return response.data;
    }
  } catch (error) {
    console.log("Error is ", error);
    throw error;
  }
});

export const getUserAppliedJobs = createAsyncThunk(
  "user/appliedjobs",
  async () => {
    try {
      const response = await api.get("job/user/applied-jobs");
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("Error is ", error);
      throw error;
    }
  }
);

export const getJobApplicants = createAsyncThunk(
  "user/jobapplicants",
  async (jobId) => {
    try {
      const response = await api.get(`job/applicants/${jobId}`);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("Error is ", error);
      throw error;
    }
  }
);

export const deleteEducation = createAsyncThunk(
  "user/deleteEducation",
  async (id) => {
    try {
      const response = await api.delete(`users/delete-education/${id}`);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      throw error;
    }
  }
);

export const updateEducation = createAsyncThunk(
  "user/updateEducation",
  async ({ id, data }) => {
    try {
      const response = await api.put(`users/update-education/${id}`, data);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      throw error;
    }
  }
);

export const deleteExperience = createAsyncThunk(
  "user/deleteExperience",
  async (id) => {
    try {
      const response = await api.delete(`users/delete-experience/${id}`);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      throw error;
    }
  }
);
export const updateExperience = createAsyncThunk(
  "user/deleteExperience",
  async ({ id, data }) => {
    try {
      const response = await api.put(`users/update-experience/${id}`, data);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      throw error;
    }
  }
);

export const updateJob = createAsyncThunk(
  "company/updateJob",
  async ({ newJobData, jobId }) => {
    try {
      const response = await api.put(`job/update/${jobId}`, newJobData);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      throw error;
    }
  }
);

export const likePost = createAsyncThunk("/likes", async (data) => {
  try {
    const response = await api.post("/likes", data);
    if (response?.data) {
      return response.data;
    }
  } catch (error) {
    console.log("errrr is ", error);
    throw error;
  }
});

export const createPost = createAsyncThunk("/posts", async (formData) => {
  try {
    const response = await api.post("/posts", formData);
    if (response?.data) {
      return response.data;
    }
  } catch (error) {
    console.log("errrr is ", error);
    throw error;
  }
});

export const updatePost = createAsyncThunk(
  "/posts",
  async ({ id, formData }) => {
    try {
      const response = await api.put(`/posts/${id}`, formData);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const getPosts = createAsyncThunk("/posts", async () => {
  try {
    const response = await api.get("/posts");
    if (response?.data) {
      return response.data;
    }
  } catch (error) {
    console.log("errrr is ", error);
    throw error;
  }
});

export const deletePost = createAsyncThunk("/posts", async (id) => {
  try {
    const response = await api.delete(`/posts/${id}`);
    if (response?.data) {
      return response.data;
    }
  } catch (error) {
    console.log("errrr is ", error);
    throw error;
  }
});

export const getPostByID = createAsyncThunk("/posts", async (id) => {
  try {
    const response = await api.post(`/posts/${id}`);
    if (response?.data) {
      return response.data;
    }
  } catch (error) {
    console.log("errrr is ", error);
    throw error;
  }
});

export const getUserFeed = createAsyncThunk("/connections/feed", async () => {
  try {
    const response = await api.get(`/connections/feed`);
    // const response = await api.get(
    //   `/connections/feed?page=${page}&limit=${limit}`
    // );
    if (response?.data) {
      return response.data;
    }
  } catch (error) {
    console.log("errrr is ", error);
    throw error;
  }
});

export const createEvent = createAsyncThunk(
  "event/createNewEvent",
  async (formData) => {
    try {
      const response = await api.post("event/createNewEvent", formData);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const updateEvent = createAsyncThunk(
  "/updateEventById",
  async ({ id, formData }) => {
    try {
      const response = await api.put(`event/updateEventById/${id}`, formData);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const getUserEvents = createAsyncThunk(
  "event/eventsList",
  async ({ page, limit }) => {
    try {
      const response = await api.get(
        `event/eventsList?page=${page}&limit=${limit}`
      );
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const getAllEvents = createAsyncThunk(
  "event/genericEvents",
  async () => {
    try {
      const response = await api.get("event/genericEvents");
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const deleteEvent = createAsyncThunk("/deleteEventById", async (id) => {
  try {
    const response = await api.delete(`event/deleteEventById/${id}`);
    if (response?.data) {
      return response.data;
    }
  } catch (error) {
    console.log("errrr is ", error);
    throw error;
  }
});

export const getEventByID = createAsyncThunk("/getEventById", async (id) => {
  try {
    const response = await api.get(`/getEventById/${id}`);
    if (response?.data) {
      return response.data;
    }
  } catch (error) {
    console.log("errrr is ", error);
    throw error;
  }
});

export const getMessages = createAsyncThunk(
  "/users/room-messages",
  async (room) => {
    try {
      const response = await api.post("/users/room-messages", room);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const getChatRooms = createAsyncThunk(
  "/users/room-lists",
  async ({ page, limit }) => {
    try {
      const response = await api.get(
        `/users/room-lists?page=${page}&limit=${limit}`
      );
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const rejectConnectionRequest = createAsyncThunk(
  "/connections/delete",
  async ({ requesterId, recieverId }) => {
    try {
      const response = await api.delete(
        `/connections/${requesterId}/${recieverId}`
      );
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const getConnectedUsers = createAsyncThunk("/connections", async () => {
  try {
    const response = await api.get("/connections");
    if (response?.data) {
      return response.data;
    }
  } catch (error) {
    console.log("errrr is ", error);
    throw error;
  }
});

export const getEventNotifications = createAsyncThunk(
  "event/organizer-notifications",
  async (organizerId) => {
    try {
      const response = await api.get(
        `/event/organizer-notifications/${organizerId}`
      );
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const getSentConnectionRequests = createAsyncThunk(
  "/connections/sended-connections",
  async () => {
    try {
      const response = await api.get("/connections/sended-connections");
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const getConnectionRequests = createAsyncThunk(
  "/connections/pending-connections",
  async () => {
    try {
      const response = await api.get("/connections/pending-connections");
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const getApprovedConnections = createAsyncThunk(
  "/users/connections-notifications",
  async () => {
    try {
      const response = await api.get("/users/connections-notifications");
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const getNotifications = createAsyncThunk(
  "/users/request-notifications",
  async () => {
    try {
      const response = await api.get("/users/request-notifications");
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);

export const attendEvent = createAsyncThunk(
  "/event/attendEvent",
  async (payload) => {
    try {
      const response = await api.post("/event/attend-event", payload);
      if (response?.data) {
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      throw error;
    }
  }
);
