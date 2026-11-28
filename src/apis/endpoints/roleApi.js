const createRoleApi = (api) => {
    const getAllRoles = async () => api.get("/api/role");
    const createRole = async (data) => api.post("/api/role", data);
    const updateRole = async ({ roleId, ...payload }) => api.put(`/api/role/${roleId}`, payload);
    const deleteRole = async (roleId) => api.delete(`/api/role/${roleId}`);

    return { getAllRoles, createRole, updateRole, deleteRole };
};

export default createRoleApi;