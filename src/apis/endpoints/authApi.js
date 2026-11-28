const createAuthApi = (api) => {
  const loginUser = async (body) => api.post("/api/auth/login", body);
  const updatePassword = async (body) => api.put("/api/auth/update-password", body);
  const getProfile = async (token) =>
    api.get(
      "/api/user/fetch-profile",
      token && {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }
    );
  return {
    loginUser,
    getProfile,
    updatePassword
  };
};

export default createAuthApi;
