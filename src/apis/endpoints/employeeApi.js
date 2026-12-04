const createEmployeeApi = (api) => {
  const addEmployees = async (body) => api.post(`/api/employee`, body);
  const fetchEmployees = async (query) => api.get(`/api/employee?page=${query.page || 1}&limit=${query.limit || 10}`);
  const getAllEmployees = async () => api.get(`/api/employee/get-all-employees`);
  const fetchSingleEmployee = async (id, payload) => api.post(`/api/employee/${id}`, payload);
  const createJds = async (payload) => api.post(`/api/employee/job-descp`, payload);
  const updateJds = async (payload) => api.put(`/api/employee/job-descp`, payload);
  const createSalary = async (payload) => api.post(`/api/employee/salary`, payload);
  const updateEmployee = async (employeeData) => api.put(`/api/employee/update-employee/${employeeData.employeeId}`, employeeData);
  const fetchEmployeeByManager = async (employeeId) => api.get(`/api/employee/fetch-employee-by-managers/${employeeId}`);
  const evaluationForm = async (body) => api.post(`/api/employee/add-evaluation`, body);
  const myEvaluation = async (employeeId, selectedYear, selectedQuarter) => api.get(`/api/employee/my-evaluation/${employeeId}?year=${selectedYear}&quarter=${selectedQuarter}`);
  const myEvaluationUpdate = async (payload) => api.put(`/api/employee/my-evaluation-update`, payload);
  const allEvaluation = async (selectedYear, selectedQuarter, company, station) => api.get(`/api/employee/all-evaluation?year=${selectedYear}&quarter=${selectedQuarter}&company=${company}&station=${station}`);
  const finalEvaluationUpdate = async (body) => api.put(`/api/employee/final-evaluation`, body);
  const uploadDocuments = async ({ employeeId, formData }) => {
    if (!employeeId) {
      throw new Error("Employee ID is required");
    }
    return api.put(
      `/api/employee/upload-documents/${employeeId}`,
      formData
    );
  };
  const updateProfileImage = async (employeeId, formData) => {
    if (!employeeId) {
      throw new Error("Employee ID is required");
    }
    return api.put(
      `/api/employee/profile-photo/${employeeId}`,
      formData
    );
  };
  const addAllowances = async (payload) => api.put(`/api/employee/add-allowances/${payload.employeeId}`, payload);
  const editAllowance = async (payload) => api.patch(`/api/employee/${payload.employeeId}/allowances/${payload._id}`, payload);

  return {
    addEmployees,
    fetchEmployees,
    updateEmployee,
    getAllEmployees,
    fetchSingleEmployee,
    createJds,
    updateJds,
    createSalary,
    fetchEmployeeByManager,
    evaluationForm,
    myEvaluation,
    myEvaluationUpdate,
    allEvaluation,
    finalEvaluationUpdate,
    uploadDocuments,
    addAllowances,
    editAllowance,
    updateProfileImage
  };
};

export default createEmployeeApi;
