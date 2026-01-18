import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, Calendar, DollarSign, TrendingUp, MapPin, 
  Download, Upload, FileText, LayoutDashboard, LogOut, Menu, X
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAppStore } from '@/lib/store';
import { useLocation } from 'wouter';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

export default function AdminDashboard() {
  const { employees, attendance, payslips, logout } = useAppStore();
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState('overview');

  const monthlyData = [
    { name: 'Jan', total: 45000 },
    { name: 'Feb', total: 52000 },
    { name: 'Mar', total: 48000 },
    { name: 'Apr', total: 61000 },
    { name: 'May', total: 55000 },
    { name: 'Jun', total: 67000 },
  ];

  const deptData = [
    { name: 'Production', value: 45 },
    { name: 'Maintenance', value: 15 },
    { name: 'Logistics', value: 25 },
    { name: 'QC', value: 15 },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6 hidden md:block">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold">FactoryPay</h1>
        </div>
        <nav className="space-y-2">
          <Button variant="ghost" className={`w-full justify-start gap-3 ${activeTab === 'overview' ? 'bg-white/10' : ''}`} onClick={() => setActiveTab('overview')}>
            <TrendingUp className="w-4 h-4" /> Overview
          </Button>
          <Button variant="ghost" className={`w-full justify-start gap-3 ${activeTab === 'employees' ? 'bg-white/10' : ''}`} onClick={() => setActiveTab('employees')}>
            <Users className="w-4 h-4" /> Employees
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setActiveTab('attendance')}>
            <Calendar className="w-4 h-4" /> Attendance
          </Button>
        </nav>
        <div className="mt-auto pt-10">
          <Button variant="ghost" className="w-full justify-start gap-3 text-red-400 hover:text-red-300" onClick={handleLogout}>
            <LogOut className="w-4 h-4" /> Logout
          </Button>
        </div>
      </aside>

      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Factory Overview</h2>
            <p className="text-slate-500">Real-time payroll analytics across all outlets</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="gap-2"><Download className="w-4 h-4" /> Export Report</Button>
            <Button className="gap-2 bg-blue-600 hover:bg-blue-700"><Upload className="w-4 h-4" /> Sync Biometric Data</Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Payroll', value: '₹4,82,000', icon: DollarSign, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Active Employees', value: employees.length, icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Avg Attendance', value: '94%', icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Factory Outlets', value: '4 Units', icon: MapPin, color: 'text-violet-600', bg: 'bg-violet-50' },
          ].map((stat, i) => (
            <Card key={i} className="border-none shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                    <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                  </div>
                  <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Payroll Trends (Monthly)</CardTitle>
              <CardDescription>Visual expenditure across last 6 months</CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v/1000}k`} />
                  <Tooltip cursor={{ fill: '#f1f5f9' }} />
                  <Bar dataKey="total" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Employee Distribution</CardTitle>
              <CardDescription>Staff count by department</CardDescription>
            </CardHeader>
            <CardContent className="h-80 flex items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deptData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {deptData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="w-1/3 space-y-2">
                {deptData.map((d, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-slate-600">{d.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Employee Table */}
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Basis</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Rate</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.map((emp) => (
                  <TableRow key={emp.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{emp.name}</p>
                        <p className="text-xs text-slate-500">{emp.id}</p>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="outline">{emp.salaryBasis}</Badge></TableCell>
                    <TableCell>{emp.location}</TableCell>
                    <TableCell>₹{emp.rate}</TableCell>
                    <TableCell><Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Active</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
