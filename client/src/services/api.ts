import { employees, payroll, attendance, departments, positions, outlets } from '../mock/data';

export const authService = {
  login: async (role: 'admin' | 'employee', identifier: string, password?: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (role === 'admin') {
      if (identifier === 'admin@factory.com' && password === 'admin123') {
        return { role: 'admin', id: 'admin', name: 'Super Admin' };
      }
    } else {
      const emp = employees.find(e => e.employee_code === identifier && e.password === (password || 'password123'));
      if (emp) {
        return { role: 'employee', id: emp.id, name: emp.name };
      }
    }
    throw new Error('Invalid credentials');
  }
};

export const payrollService = {
  getDashboardSummary: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const totalEmployees = employees.length;
    const monthlyCost = payroll.filter(p => p.month === 'November' && p.year === 2025).reduce((acc, curr) => acc + curr.gross_salary, 0);
    const dailyCost = Math.round(monthlyCost / 22);
    const yearlyCost = monthlyCost * 12;

    return {
      totalEmployees,
      monthlyCost,
      dailyCost,
      yearlyCost,
      staffByType: [
        { name: 'Monthly', value: employees.filter(e => e.salary_type === 'MONTHLY').length },
        { name: 'Daily', value: employees.filter(e => e.salary_type === 'DAILY').length },
        { name: 'Hourly', value: employees.filter(e => e.salary_type === 'HOURLY').length },
      ],
      deptCost: departments.map(d => ({
        name: d.name,
        cost: employees.filter(e => e.department_id === d.id).length * 30000 // Mock avg
      }))
    };
  },

  getEmployees: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return employees.map(emp => ({
      ...emp,
      department: departments.find(d => d.id === emp.department_id)?.name,
      position: positions.find(p => p.id === emp.position_id)?.title,
      outlet: outlets.find(o => o.id === emp.outlet_id)?.name
    }));
  },

  getPayslips: async (employeeId: string) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return payroll.filter(p => p.employee_id === employeeId);
  }
};
