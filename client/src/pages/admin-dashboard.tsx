import { useState, useRef } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import {
  Building2, Upload, Users, FileText, Plus, LogOut, Menu, X,
  Calendar, DollarSign, UserCheck, AlertCircle, Download, ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppStore, sampleCSV, AttendanceRecord } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function AdminDashboard() {
  const [, navigate] = useLocation();
  const { auth, logout, employees, attendance, payslips, addEmployee, uploadAttendance, generatePayslips } = useAppStore();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedMonth, setSelectedMonth] = useState('December');
  const [selectedYear, setSelectedYear] = useState(2025);
  
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    email: '',
    department: '',
    position: '',
    joiningDate: '',
    salary: '',
  });

  if (!auth.isAuthenticated || auth.role !== 'admin') {
    navigate('/');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      parseCSV(text);
    };
    reader.readAsText(file);
  };

  const parseCSV = (csvText: string) => {
    const lines = csvText.trim().split('\n');
    const records: AttendanceRecord[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      if (values.length >= 5) {
        records.push({
          employeeId: values[0],
          month: selectedMonth,
          year: selectedYear,
          daysPresent: parseInt(values[1]) || 0,
          daysAbsent: parseInt(values[2]) || 0,
          daysLeave: parseInt(values[3]) || 0,
          totalWorkingDays: parseInt(values[4]) || 22,
        });
      }
    }

    if (records.length > 0) {
      uploadAttendance(records);
      toast({
        title: 'Attendance Uploaded',
        description: `Successfully uploaded ${records.length} attendance records for ${selectedMonth} ${selectedYear}`,
      });
    } else {
      toast({
        title: 'Upload Failed',
        description: 'No valid records found in the CSV file',
        variant: 'destructive',
      });
    }
  };

  const handleAddEmployee = () => {
    if (!newEmployee.name || !newEmployee.email || !newEmployee.department || !newEmployee.position || !newEmployee.salary) {
      toast({ title: 'Missing Fields', description: 'Please fill in all required fields', variant: 'destructive' });
      return;
    }

    addEmployee({
      name: newEmployee.name,
      email: newEmployee.email,
      department: newEmployee.department,
      position: newEmployee.position,
      joiningDate: newEmployee.joiningDate || new Date().toISOString().split('T')[0],
      salary: parseFloat(newEmployee.salary),
    });

    toast({ title: 'Employee Added', description: `${newEmployee.name} has been added to the system` });
    setNewEmployee({ name: '', email: '', department: '', position: '', joiningDate: '', salary: '' });
  };

  const handleGeneratePayslips = () => {
    const count = generatePayslips(selectedMonth, selectedYear);
    if (count > 0) {
      toast({ title: 'Payslips Generated', description: `Successfully generated ${count} payslips for ${selectedMonth} ${selectedYear}` });
    } else {
      toast({ title: 'No Payslips Generated', description: 'Payslips already exist or no attendance data found for this period', variant: 'destructive' });
    }
  };

  const downloadSampleCSV = () => {
    const blob = new Blob([sampleCSV], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample_attendance.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const currentAttendance = attendance.filter(a => a.month === selectedMonth && a.year === selectedYear);
  const currentPayslips = payslips.filter(p => p.month === selectedMonth && p.year === selectedYear);
  const totalPayroll = currentPayslips.reduce((sum, p) => sum + p.netSalary, 0);

  return (
    <div className="min-h-screen bg-background flex">
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground transform transition-transform duration-200 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-20'}`}>
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-sidebar-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center flex-shrink-0">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              {sidebarOpen && <span className="font-display font-bold text-lg">PayrollPro</span>}
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            {[
              { id: 'overview', icon: Building2, label: 'Overview' },
              { id: 'employees', icon: Users, label: 'Employees' },
              { id: 'attendance', icon: Calendar, label: 'Attendance' },
              { id: 'payslips', icon: FileText, label: 'Payslips' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${activeTab === item.id ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'hover:bg-sidebar-accent/50'}`}
                data-testid={`nav-${item.id}`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-sidebar-border">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
              data-testid="button-logout"
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span>Logout</span>}
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 hover:bg-muted rounded-lg">
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <div>
                <h1 className="text-2xl font-display font-bold">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground">Manage employees and payroll</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-36" data-testid="select-month">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {months.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={String(selectedYear)} onValueChange={(v) => setSelectedYear(parseInt(v))}>
                <SelectTrigger className="w-24" data-testid="select-year">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[2024, 2025, 2026].map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        </header>

        <div className="p-6">
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Employees', value: employees.length, icon: Users, color: 'from-blue-500 to-blue-600' },
                  { label: 'Attendance Records', value: currentAttendance.length, icon: UserCheck, color: 'from-green-500 to-green-600' },
                  { label: 'Payslips Generated', value: currentPayslips.length, icon: FileText, color: 'from-purple-500 to-purple-600' },
                  { label: 'Total Payroll', value: `$${totalPayroll.toLocaleString()}`, icon: DollarSign, color: 'from-amber-500 to-amber-600' },
                ].map((stat, i) => (
                  <Card key={i} className="card-hover border-0 shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">{stat.label}</p>
                          <p className="text-2xl font-display font-bold mt-1">{stat.value}</p>
                        </div>
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                          <stat.icon className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-0 shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Upload className="w-5 h-5" />
                      Upload Attendance
                    </CardTitle>
                    <CardDescription>Upload CSV file with monthly attendance data</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="border-2 border-dashed rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                      <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
                      <p className="font-medium">Click to upload CSV</p>
                      <p className="text-sm text-muted-foreground mt-1">or drag and drop</p>
                      <input ref={fileInputRef} type="file" accept=".csv" onChange={handleFileUpload} className="hidden" data-testid="input-csv-upload" />
                    </div>
                    <Button variant="outline" onClick={downloadSampleCSV} className="w-full gap-2" data-testid="button-download-sample">
                      <Download className="w-4 h-4" /> Download Sample CSV
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Generate Payslips
                    </CardTitle>
                    <CardDescription>Generate payslips for employees with attendance data</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-muted/50 rounded-xl p-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Period</span>
                        <span className="font-medium">{selectedMonth} {selectedYear}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Attendance Records</span>
                        <span className="font-medium">{currentAttendance.length}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Already Generated</span>
                        <span className="font-medium">{currentPayslips.length}</span>
                      </div>
                    </div>
                    <Button onClick={handleGeneratePayslips} className="w-full gap-2" disabled={currentAttendance.length === 0} data-testid="button-generate-payslips">
                      <FileText className="w-4 h-4" /> Generate Payslips
                    </Button>
                    {currentAttendance.length === 0 && (
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" /> Upload attendance data first
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}

          {activeTab === 'employees' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-display font-semibold">Employee List</h2>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="gap-2" data-testid="button-add-employee">
                      <Plus className="w-4 h-4" /> Add Employee
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Add New Employee</DialogTitle>
                      <DialogDescription>Enter the details for the new employee</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label>Full Name *</Label>
                        <Input value={newEmployee.name} onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })} placeholder="John Doe" data-testid="input-new-name" />
                      </div>
                      <div className="grid gap-2">
                        <Label>Email *</Label>
                        <Input type="email" value={newEmployee.email} onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })} placeholder="john@company.com" data-testid="input-new-email" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label>Department *</Label>
                          <Input value={newEmployee.department} onChange={(e) => setNewEmployee({ ...newEmployee, department: e.target.value })} placeholder="Engineering" data-testid="input-new-department" />
                        </div>
                        <div className="grid gap-2">
                          <Label>Position *</Label>
                          <Input value={newEmployee.position} onChange={(e) => setNewEmployee({ ...newEmployee, position: e.target.value })} placeholder="Developer" data-testid="input-new-position" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label>Joining Date</Label>
                          <Input type="date" value={newEmployee.joiningDate} onChange={(e) => setNewEmployee({ ...newEmployee, joiningDate: e.target.value })} data-testid="input-new-date" />
                        </div>
                        <div className="grid gap-2">
                          <Label>Annual Salary ($) *</Label>
                          <Input type="number" value={newEmployee.salary} onChange={(e) => setNewEmployee({ ...newEmployee, salary: e.target.value })} placeholder="50000" data-testid="input-new-salary" />
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <DialogClose asChild>
                        <Button onClick={handleAddEmployee} data-testid="button-confirm-add">Add Employee</Button>
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <Card className="border-0 shadow-md overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead>ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Position</TableHead>
                      <TableHead className="text-right">Salary</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {employees.map((emp) => (
                      <TableRow key={emp.id} data-testid={`row-employee-${emp.id}`}>
                        <TableCell className="font-mono text-sm">{emp.id}</TableCell>
                        <TableCell className="font-medium">{emp.name}</TableCell>
                        <TableCell className="text-muted-foreground">{emp.email}</TableCell>
                        <TableCell><Badge variant="secondary">{emp.department}</Badge></TableCell>
                        <TableCell>{emp.position}</TableCell>
                        <TableCell className="text-right font-medium">${emp.salary.toLocaleString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </motion.div>
          )}

          {activeTab === 'attendance' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h2 className="text-xl font-display font-semibold">Attendance Records - {selectedMonth} {selectedYear}</h2>
              
              <Card className="border-0 shadow-md overflow-hidden">
                {currentAttendance.length === 0 ? (
                  <div className="p-12 text-center">
                    <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="font-medium">No attendance data for this period</p>
                    <p className="text-sm text-muted-foreground mt-1">Upload a CSV file to add attendance records</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead>Employee ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead className="text-center">Days Present</TableHead>
                        <TableHead className="text-center">Days Absent</TableHead>
                        <TableHead className="text-center">Days Leave</TableHead>
                        <TableHead className="text-center">Working Days</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {currentAttendance.map((att) => {
                        const emp = employees.find(e => e.id === att.employeeId);
                        return (
                          <TableRow key={att.employeeId} data-testid={`row-attendance-${att.employeeId}`}>
                            <TableCell className="font-mono text-sm">{att.employeeId}</TableCell>
                            <TableCell className="font-medium">{emp?.name || 'Unknown'}</TableCell>
                            <TableCell className="text-center"><Badge className="bg-green-100 text-green-700">{att.daysPresent}</Badge></TableCell>
                            <TableCell className="text-center"><Badge className="bg-red-100 text-red-700">{att.daysAbsent}</Badge></TableCell>
                            <TableCell className="text-center"><Badge className="bg-amber-100 text-amber-700">{att.daysLeave}</Badge></TableCell>
                            <TableCell className="text-center">{att.totalWorkingDays}</TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                )}
              </Card>
            </motion.div>
          )}

          {activeTab === 'payslips' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h2 className="text-xl font-display font-semibold">Generated Payslips - {selectedMonth} {selectedYear}</h2>
              
              <Card className="border-0 shadow-md overflow-hidden">
                {currentPayslips.length === 0 ? (
                  <div className="p-12 text-center">
                    <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="font-medium">No payslips generated for this period</p>
                    <p className="text-sm text-muted-foreground mt-1">Upload attendance and generate payslips</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead>ID</TableHead>
                        <TableHead>Employee</TableHead>
                        <TableHead className="text-right">Gross Salary</TableHead>
                        <TableHead className="text-right">Deductions</TableHead>
                        <TableHead className="text-right">Net Salary</TableHead>
                        <TableHead className="text-center">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {currentPayslips.map((ps) => {
                        const emp = employees.find(e => e.id === ps.employeeId);
                        return (
                          <TableRow key={ps.id} data-testid={`row-payslip-${ps.id}`}>
                            <TableCell className="font-mono text-sm">{ps.id}</TableCell>
                            <TableCell className="font-medium">{emp?.name || ps.employeeId}</TableCell>
                            <TableCell className="text-right">${ps.grossSalary.toLocaleString()}</TableCell>
                            <TableCell className="text-right text-red-600">-${ps.deductions.toLocaleString()}</TableCell>
                            <TableCell className="text-right font-bold text-green-600">${ps.netSalary.toLocaleString()}</TableCell>
                            <TableCell className="text-center">
                              <Badge variant={ps.status === 'downloaded' ? 'secondary' : 'default'}>
                                {ps.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                )}
              </Card>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
