const createCompaniesApi = (api) => {
    const getCompanies = async (data) => api.get(`/api/company`, data);
    const getStationsByCompanyId = async (companyId) => api.get(`/api/station/${companyId}`);
    const getDepartByStationId = async (stationId) => api.get(`/api/department/${stationId}`);

    return {
        getCompanies,
        getStationsByCompanyId,
        getDepartByStationId,
    };
};

export default createCompaniesApi;