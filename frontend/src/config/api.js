export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  GET_PHOTOS: () => API_BASE_URL + "/api/photos",
  POST_PHOTOS: () => API_BASE_URL + "/api/photos",
  GET_VOICE-NOTES: () => API_BASE_URL + "/api/voice-notes",
  POST_VOICE-NOTES: () => API_BASE_URL + "/api/voice-notes",
  GET_LOCATIONS: () => API_BASE_URL + "/api/locations",
  POST_LOCATIONS: () => API_BASE_URL + "/api/locations",
  GET_EVENTS: () => API_BASE_URL + "/api/events",
  POST_EVENTS: () => API_BASE_URL + "/api/events",
  GET_DOCUMENTARIES: () => API_BASE_URL + "/api/documentaries",
  POST_DOCUMENTARIES_GENERATE: () => API_BASE_URL + "/api/documentaries/generate",
  GET_USER_PROFILE: () => API_BASE_URL + "/api/user/profile",
  PUT_USER_PROFILE: () => API_BASE_URL + "/api/user/profile"
};
