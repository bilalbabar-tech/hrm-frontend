const createPayrollApi = (api) => {
    const calculateTax = async (value) => api.post(`/api/payroll/calculate-tax`, value);

    return { calculateTax };
};

export default createPayrollApi;