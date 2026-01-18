import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, Mail, MapPin, Briefcase, Calendar, FileText, 
  Download, LogOut, Building2, Clock, DollarSign, ChevronRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/lib/store';
import { useLocation } from 'wouter';
import { format } from 'date-fns';
import { generatePayslipPDF } from '@/lib/pdf-generator';

export default function EmployeeDashboard() {
  const { user, employees, payroll, fetchDashboardData, logout } = useAppStore();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (!user || user.role !== 'employee') {
      navigate('/');
    } else {
      fetchDashboardData();
    }
  }, [user]);

  if (!user || !employees.length) return <div className="h-screen flex items-center justify-center font-bold text-slate-400 animate-pulse">Initializing Portal...</div>;

  const employee = employees.find(e => e.id === user.id);
  const myPayslips = payroll;

  if (!employee) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#FDFDFE]">
      {/* Top Navbar */}
      <nav className="h-16 border-b border-slate-100 bg-white sticky top-0 z-20">
        <div className="max-w-5xl mx-auto h-full px-4 lg:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-black text-slate-900 tracking-tight">FactoryPro</span>
          </div>
          <Button variant="ghost" onClick={handleLogout} className="text-slate-500 gap-2 hover:bg-red-50 hover:text-red-600 px-2 sm:px-4">
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">Sign Out</span>
          </Button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 lg:px-6 py-6 lg:py-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 lg:space-y-10"
        >
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row md:items-center gap-6 lg:gap-8">
            <div className="relative mx-auto md:mx-0">
              <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-[2rem] lg:rounded-[2.5rem] bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-3xl lg:text-4xl font-black shadow-xl shadow-blue-100 ring-4 ring-white">
                {employee.name.split(' ').map((n: string) => n[0]).join('')}
              </div>
              <div className="absolute -bottom-1 -right-1 w-8 h-8 lg:w-10 lg:h-10 bg-emerald-500 border-4 border-white rounded-xl lg:rounded-2xl flex items-center justify-center">
                <Badge variant="outline" className="border-none p-0">
                  <Clock className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                </Badge>
              </div>
            </div>
            
            <div className="flex-1 space-y-2 text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center gap-2 lg:gap-3">
                <h2 className="text-2xl lg:text-4xl font-black text-slate-900 tracking-tight">{employee.name}</h2>
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none rounded-full px-4 text-[10px] font-black uppercase w-fit">
                  {employee.salary_type}
                </Badge>
              </div>
              <p className="text-base lg:text-lg font-medium text-slate-500 flex flex-wrap items-center justify-center md:justify-start gap-2">
                {employee.position} <span className="hidden sm:block w-1 h-1 bg-slate-300 rounded-full" /> <span className="w-full sm:w-auto">{employee.department}</span>
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
                <div className="flex items-center gap-1.5 text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest">
                  <MapPin className="w-4 h-4 text-blue-500" /> {employee.location || employee.outlet}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest">
                  <Calendar className="w-4 h-4 text-indigo-500" /> Joined {employee.joining_date ? format(new Date(employee.joining_date), 'MMMM yyyy') : 'N/A'}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Info Section */}
            <div className="space-y-6 order-2 lg:order-1">
              <Card className="border-none shadow-sm ring-1 ring-slate-100 rounded-[1.5rem] lg:rounded-[2rem]">
                <CardHeader className="p-6 pb-2">
                  <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-400">Account Details</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-2 space-y-4">
                  <InfoItem icon={Mail} label="Work Email" value={employee.email} />
                  <InfoItem icon={Briefcase} label="Employee Code" value={employee.employee_code} />
                  <InfoItem icon={DollarSign} label="Pay Structure" value={`${employee.salary_type} BASIS`} />
                </CardContent>
              </Card>

              <Card className="bg-slate-900 border-none text-white overflow-hidden relative rounded-[1.5rem] lg:rounded-[2rem]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-3xl -mr-10 -mt-10" />
                <CardContent className="p-6 space-y-4 relative z-10">
                  <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Quick Support</p>
                  <h3 className="text-lg lg:text-xl font-bold leading-tight">Need help?</h3>
                  <p className="text-sm text-slate-400">Contact HR department for any discrepancies.</p>
                  <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 font-bold h-12 rounded-xl">Message HR</Button>
                </CardContent>
              </Card>
            </div>

            {/* Payslips Section */}
            <div className="lg:col-span-2 space-y-4 lg:space-y-6 order-1 lg:order-2">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-lg lg:text-xl font-black text-slate-900">Salary Statements</h3>
                <p className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest">{myPayslips.length} Records</p>
              </div>

              <div className="space-y-3">
                {myPayslips.length === 0 ? (
                  <div className="py-20 text-center bg-slate-50 rounded-[1.5rem] lg:rounded-[2rem] border-2 border-dashed border-slate-200">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500 font-medium">No salary slips generated yet.</p>
                  </div>
                ) : (
                  myPayslips.map((slip, i) => (
                    <motion.div 
                      key={slip.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 lg:p-6 bg-white border border-slate-100 rounded-[1.5rem] lg:rounded-[2rem] hover:shadow-xl hover:shadow-blue-900/5 transition-all cursor-pointer gap-4"
                    >
                      <div className="flex items-center gap-4 lg:gap-6">
                        <div className="w-12 h-12 lg:w-14 lg:h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <FileText className="w-5 h-5 lg:w-6 lg:h-6" />
                        </div>
                        <div>
                          <p className="text-base lg:text-lg font-black text-slate-900 tracking-tight">{slip.month} {slip.year}</p>
                          <p className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest">Generated {format(new Date(slip.generated_at), 'dd MMM yyyy')}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between sm:justify-end gap-4 lg:gap-8 border-t sm:border-t-0 pt-4 sm:pt-0">
                        <div className="text-left sm:text-right">
                          <p className="text-[8px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest">Net Payable</p>
                          <p className="text-xl lg:text-2xl font-black text-blue-600 tracking-tighter">₹{slip.gross_salary.toLocaleString()}</p>
                        </div>
                        <Button onClick={() => generatePayslipPDF(employee, slip)} className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl lg:rounded-2xl bg-slate-900 hover:bg-blue-600 text-white p-0 shadow-lg shadow-slate-200 transition-all">
                          <Download className="w-4 h-4 lg:w-5 lg:h-5" />
                        </Button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

function InfoItem({ icon: Icon, label, value }: any) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center flex-shrink-0">
        <Icon className="w-4 h-4 text-slate-400" />
      </div>
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
        <p className="text-sm font-bold text-slate-900 mt-0.5">{value}</p>
      </div>
    </div>
  );
}
