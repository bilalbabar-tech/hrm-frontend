const createManagerApi = (api) => {
    const fetchManagers = async (values) => api.get(`/api/role/manager/${values.stId}/${values.deptId}`);
    return {
        fetchManagers,
    };
};

export default createManagerApi;