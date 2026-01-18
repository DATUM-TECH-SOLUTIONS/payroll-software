import { useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, Users, Calendar, DollarSign, MapPin, 
  BarChart3, PieChart, ArrowUpRight, Plus, Upload, FileText,
  LogOut, Settings, Factory, Activity, ChevronRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAppStore } from '@/lib/store';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, Cell, PieChart as RePieChart, Pie
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

export default function AdminDashboard() {
  const { employees, payroll, outlets, departments, logout } = useAppStore();
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState('overview');

  const monthlyCostData = [
    { name: 'Jul', cost: 420000 },
    { name: 'Aug', cost: 450000 },
    { name: 'Sep', cost: 480000 },
    { name: 'Oct', cost: 440000 },
    { name: 'Nov', cost: 510000 },
    { name: 'Dec', cost: 550000 },
  ];

  const typeData = [
    { name: 'Monthly', value: employees.filter(e => e.salary_type === 'MONTHLY').length },
    { name: 'Daily', value: employees.filter(e => e.salary_type === 'DAILY').length },
    { name: 'Hourly', value: employees.filter(e => e.salary_type === 'HOURLY').length },
  ];

  const totalMonthlyCost = payroll.reduce((acc, curr) => acc + curr.gross_salary, 0);

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
            <Factory className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-tight">FactoryPro</h1>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Payroll Systems</p>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <SidebarLink active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon={LayoutDashboard} label="Dashboard" />
          <SidebarLink active={activeTab === 'employees'} onClick={() => setActiveTab('employees')} icon={Users} label="Employees" />
          <SidebarLink active={activeTab === 'payroll'} onClick={() => setActiveTab('payroll')} icon={DollarSign} label="Payroll" />
          <SidebarLink active={activeTab === 'attendance'} onClick={() => setActiveTab('attendance')} icon={Activity} label="Biometrics" />
          <div className="pt-4 pb-2 px-3">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Configuration</p>
          </div>
          <SidebarLink active={activeTab === 'outlets'} onClick={() => setActiveTab('outlets')} icon={MapPin} label="Outlets" />
          <SidebarLink active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} icon={Settings} label="Settings" />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={() => { logout(); navigate('/'); }}
            className="w-full flex items-center gap-3 px-3 py-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
          <h2 className="text-lg font-bold text-slate-800 capitalize">{activeTab}</h2>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <p className="text-sm font-bold text-slate-900">Admin Panel</p>
              <p className="text-[10px] text-green-600 font-bold uppercase tracking-tighter flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Live Server
              </p>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center">
              <Users className="w-4 h-4 text-slate-500" />
            </div>
          </div>
        </header>

        <div className="p-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Bar */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard label="Monthly Payroll" value={`₹${totalMonthlyCost.toLocaleString()}`} icon={DollarSign} trend="+12.5%" color="blue" />
                <StatCard label="Total Staff" value={employees.length} icon={Users} trend="+2 new" color="indigo" />
                <StatCard label="Daily Cost" value="₹18,400" icon={Activity} trend="-2%" color="emerald" />
                <StatCard label="Active Outlets" value={outlets.length} icon={MapPin} color="amber" />
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 border-none shadow-sm ring-1 ring-slate-200">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <div>
                      <CardTitle className="text-base font-bold">Salary Cost Analysis</CardTitle>
                      <CardDescription>Visual breakdown of monthly expenditures</CardDescription>
                    </div>
                    <Select defaultValue="6months">
                      <SelectTrigger className="w-[130px] h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="6months">Last 6 Months</SelectItem>
                        <SelectItem value="year">Full Year</SelectItem>
                      </SelectContent>
                    </Select>
                  </CardHeader>
                  <CardContent className="h-[300px] pt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={monthlyCostData}>
                        <defs>
                          <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} tickFormatter={(v) => `₹${v/1000}k`} />
                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                        <Area type="monotone" dataKey="cost" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorCost)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-sm ring-1 ring-slate-200">
                  <CardHeader>
                    <CardTitle className="text-base font-bold">Employee Composition</CardTitle>
                    <CardDescription>By salary payment type</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[300px] flex flex-col items-center justify-center">
                    <ResponsiveContainer width="100%" height="200px">
                      <RePieChart>
                        <Pie
                          data={typeData}
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {typeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </RePieChart>
                    </ResponsiveContainer>
                    <div className="w-full mt-4 grid grid-cols-3 gap-2">
                      {typeData.map((d, i) => (
                        <div key={i} className="text-center">
                          <p className="text-[10px] font-bold text-slate-400 uppercase">{d.name}</p>
                          <p className="text-lg font-bold" style={{ color: COLORS[i] }}>{d.value}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ActionCard title="Generate Payroll" desc="Run monthly salary calculations" icon={DollarSign} onClick={() => setActiveTab('payroll')} color="blue" />
                <ActionCard title="Sync Attendance" desc="Pull from face-recognition DB" icon={Activity} color="emerald" />
                <ActionCard title="Import CSV" desc="Upload bulk attendance data" icon={Upload} color="amber" />
              </div>
            </div>
          )}

          {activeTab === 'employees' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Staff Registry</h3>
                  <p className="text-sm text-slate-500">Manage all factory employees and salary types</p>
                </div>
                <Button className="gap-2 bg-blue-600 hover:bg-blue-700 h-10 shadow-lg shadow-blue-100">
                  <Plus className="w-4 h-4" /> Add New Employee
                </Button>
              </div>

              <Card className="border-none shadow-sm ring-1 ring-slate-200 overflow-hidden">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead className="font-bold text-slate-700">Employee Code</TableHead>
                      <TableHead className="font-bold text-slate-700">Full Name</TableHead>
                      <TableHead className="font-bold text-slate-700">Type</TableHead>
                      <TableHead className="font-bold text-slate-700">Dept & Position</TableHead>
                      <TableHead className="font-bold text-slate-700">Outlet</TableHead>
                      <TableHead className="text-right font-bold text-slate-700">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {employees.map((emp) => (
                      <TableRow key={emp.id} className="hover:bg-slate-50/50">
                        <TableCell className="font-mono text-xs font-bold text-blue-600">{emp.employee_code}</TableCell>
                        <TableCell>
                          <div className="font-medium text-slate-900">{emp.name}</div>
                          <div className="text-[10px] text-slate-400 font-medium">{emp.email}</div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={`capitalize rounded-full px-3 py-0 h-5 text-[10px] font-bold ${
                            emp.salary_type === 'MONTHLY' ? 'border-blue-200 text-blue-700 bg-blue-50' :
                            emp.salary_type === 'DAILY' ? 'border-emerald-200 text-emerald-700 bg-emerald-50' :
                            'border-amber-200 text-amber-700 bg-amber-50'
                          }`}>
                            {emp.salary_type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm font-medium text-slate-700">{emp.position}</div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase">{emp.department}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            {emp.location}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
                            <Settings className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ active, icon: Icon, label, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
        active 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'}`} />
      <span className="font-bold text-sm">{label}</span>
      {active && <ChevronRight className="w-4 h-4 ml-auto opacity-50" />}
    </button>
  );
}

function StatCard({ label, value, icon: Icon, trend, color }: any) {
  const colors: any = {
    blue: 'text-blue-600 bg-blue-50',
    indigo: 'text-indigo-600 bg-indigo-50',
    emerald: 'text-emerald-600 bg-emerald-50',
    amber: 'text-amber-600 bg-amber-50'
  };

  return (
    <Card className="border-none shadow-sm ring-1 ring-slate-200">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-2 rounded-lg ${colors[color]}`}>
            <Icon className="w-5 h-5" />
          </div>
          {trend && (
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              trend.startsWith('+') ? 'text-emerald-700 bg-emerald-50' : 'text-red-700 bg-red-50'
            }`}>
              {trend}
            </span>
          )}
        </div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
        <h3 className="text-2xl font-black text-slate-900 mt-1">{value}</h3>
      </CardContent>
    </Card>
  );
}

function ActionCard({ title, desc, icon: Icon, color, onClick }: any) {
  const colors: any = {
    blue: 'hover:border-blue-200 hover:bg-blue-50/50 group-hover:bg-blue-600 group-hover:text-white',
    emerald: 'hover:border-emerald-200 hover:bg-emerald-50/50 group-hover:bg-emerald-600 group-hover:text-white',
    amber: 'hover:border-amber-200 hover:bg-amber-50/50 group-hover:bg-amber-600 group-hover:text-white'
  };

  const iconColors: any = {
    blue: 'bg-blue-50 text-blue-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600'
  };

  return (
    <button onClick={onClick} className={`group text-left p-6 rounded-2xl border border-slate-200 transition-all ${colors[color]}`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all ${iconColors[color]}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h4 className="font-bold text-slate-900 group-hover:text-inherit">{title}</h4>
      <p className="text-sm text-slate-500 mt-1 group-hover:text-inherit/80">{desc}</p>
    </button>
  );
}
