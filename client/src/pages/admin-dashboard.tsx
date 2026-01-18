import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, Calendar, DollarSign, TrendingUp, MapPin, 
  Download, Upload, FileText, LayoutDashboard, LogOut, Menu, X, Factory, Activity, ChevronRight, Plus, User as UserIcon
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/lib/store';
import { useLocation } from 'wouter';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

export default function AdminDashboard() {
  const { user, summary, employees, fetchDashboardData, logout } = useAppStore();
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
    } else {
      fetchDashboardData();
    }
  }, [user]);

  if (!summary) return <div className="h-screen flex items-center justify-center font-bold text-slate-400 animate-pulse">Initializing Factory Console...</div>;

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 hidden lg:flex flex-col">
        <div className="p-8 flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
            <Factory className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight">FactoryPro</h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Enterprise Console</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <SidebarBtn active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon={LayoutDashboard} label="Operations Control" />
          <SidebarBtn active={activeTab === 'employees'} onClick={() => setActiveTab('employees')} icon={Users} label="Worker Registry" />
          <SidebarBtn active={activeTab === 'payroll'} onClick={() => setActiveTab('payroll')} icon={DollarSign} label="Payroll History" />
          <SidebarBtn active={activeTab === 'biometrics'} onClick={() => setActiveTab('biometrics')} icon={Activity} label="Face Bio Logs" />
          <div className="pt-8 pb-2 px-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Configuration</p>
          </div>
          <SidebarBtn active={activeTab === 'outlets'} onClick={() => setActiveTab('outlets')} icon={MapPin} label="Factory Units" />
        </nav>

        <div className="p-6 border-t border-slate-100">
          <button onClick={() => { logout(); navigate('/'); }} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all font-bold text-sm">
            <LogOut className="w-5 h-5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-10 flex items-center justify-between sticky top-0 z-20">
          <h2 className="text-xl font-black text-slate-900 capitalize tracking-tight">{activeTab.replace('-', ' ')}</h2>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-sm font-black text-slate-900">{user?.name}</p>
              <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Live Systems
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-slate-400" />
            </div>
          </div>
        </header>

        <div className="p-10 space-y-10">
          {activeTab === 'overview' && (
            <>
              {/* Stats Bar */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <StatCard label="Monthly Payroll" value={`₹${summary.monthlyCost.toLocaleString()}`} icon={DollarSign} color="blue" trend="+14% vs LY" />
                <StatCard label="Total Staff" value={summary.totalEmployees} icon={Users} color="indigo" trend="4 Units Active" />
                <StatCard label="Daily Burn" value={`₹${summary.dailyCost.toLocaleString()}`} icon={Activity} color="emerald" trend="-2% vs PM" />
                <StatCard label="Annual Est." value={`₹${(summary.yearlyCost/1000000).toFixed(1)}M`} icon={TrendingUp} color="amber" />
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 border-none shadow-sm ring-1 ring-slate-200 rounded-[2rem] overflow-hidden">
                  <CardHeader className="p-8 flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-lg font-black text-slate-900">Cost Analysis</CardTitle>
                      <CardDescription className="text-xs font-bold uppercase tracking-widest text-slate-400">Monthly Expenditure Tracking</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="h-[350px] px-8 pb-8">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={summary.deptCost}>
                        <defs>
                          <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 700, fill: '#94a3b8'}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 700, fill: '#94a3b8'}} tickFormatter={v => `₹${v/1000}k`} />
                        <Tooltip contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                        <Area type="monotone" dataKey="cost" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorCost)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-sm ring-1 ring-slate-200 rounded-[2rem]">
                  <CardHeader className="p-8">
                    <CardTitle className="text-lg font-black text-slate-900">Workforce</CardTitle>
                    <CardDescription className="text-xs font-bold uppercase tracking-widest text-slate-400">Employee Type Split</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[350px] flex flex-col items-center justify-center p-8">
                    <ResponsiveContainer width="100%" height="200px">
                      <PieChart>
                        <Pie data={summary.staffByType} innerRadius={65} outerRadius={90} paddingAngle={8} dataKey="value">
                          {summary.staffByType.map((entry: any, index: number) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="w-full mt-10 grid grid-cols-3 gap-4">
                      {summary.staffByType.map((d: any, i: number) => (
                        <div key={i} className="text-center">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{d.name}</p>
                          <p className="text-2xl font-black" style={{ color: COLORS[i] }}>{d.value}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <ActionCard title="Generate Monthly Payroll" desc="Initiate bulk salary calculations" icon={DollarSign} color="blue" />
                <ActionCard title="Biometric Face-Sync" desc="Pull attendance from cloud DB" icon={Activity} color="emerald" />
                <ActionCard title="Export HR Audit" desc="Generate compliance reports" icon={FileText} color="amber" />
              </div>
            </>
          )}

          {activeTab === 'employees' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Worker Registry</h3>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Active Staff Profiles</p>
                </div>
                <Button className="h-14 px-8 bg-blue-600 hover:bg-blue-700 rounded-2xl font-black shadow-xl shadow-blue-200 gap-3">
                  <Plus className="w-5 h-5" /> Onboard Worker
                </Button>
              </div>

              <Card className="border-none shadow-sm ring-1 ring-slate-200 rounded-[2rem] overflow-hidden">
                <Table>
                  <TableHeader className="bg-slate-50/50">
                    <TableRow className="h-16">
                      <TableHead className="font-black text-slate-900 pl-8">Code</TableHead>
                      <TableHead className="font-black text-slate-900">Worker Detail</TableHead>
                      <TableHead className="font-black text-slate-900">Type</TableHead>
                      <TableHead className="font-black text-slate-900">Deployment</TableHead>
                      <TableHead className="text-right font-black text-slate-900 pr-8">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {employees.map((emp) => (
                      <TableRow key={emp.id} className="h-24 hover:bg-slate-50/50 transition-colors">
                        <TableCell className="pl-8">
                          <Badge variant="outline" className="font-black text-blue-600 border-blue-100 bg-blue-50/50 px-3 py-1 rounded-lg">{emp.employee_code}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="font-black text-slate-900">{emp.name}</div>
                          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{emp.position}</div>
                        </TableCell>
                        <TableCell>
                          <Badge className={`rounded-lg px-3 py-1 text-[10px] font-black uppercase tracking-widest ${
                            emp.salary_type === 'MONTHLY' ? 'bg-blue-100 text-blue-700' :
                            emp.salary_type === 'DAILY' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {emp.salary_type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-widest">
                            <MapPin className="w-3.5 h-3.5 text-slate-300" /> {emp.outlet}
                          </div>
                          <div className="text-[10px] font-bold text-slate-400 mt-1">{emp.department}</div>
                        </TableCell>
                        <TableCell className="text-right pr-8">
                          <Button variant="ghost" size="icon" className="rounded-xl hover:bg-white hover:shadow-md"><ChevronRight className="w-5 h-5" /></Button>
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

function SidebarBtn({ active, icon: Icon, label, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
        active 
          ? 'bg-blue-600 text-white shadow-2xl shadow-blue-200' 
          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-bold'
      }`}
    >
      <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${active ? 'text-white' : 'text-slate-300'}`} />
      <span className={`text-sm tracking-tight ${active ? 'font-black' : 'font-bold'}`}>{label}</span>
    </button>
  );
}

function StatCard({ label, value, icon: Icon, color, trend }: any) {
  const themes: any = {
    blue: 'bg-blue-600 text-white shadow-blue-100',
    indigo: 'bg-white text-indigo-600 ring-slate-200',
    emerald: 'bg-white text-emerald-600 ring-slate-200',
    amber: 'bg-white text-amber-600 ring-slate-200'
  };

  return (
    <Card className={`border-none shadow-sm ring-1 rounded-[2rem] overflow-hidden ${themes[color]}`}>
      <CardContent className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div className={`p-3 rounded-xl ${color === 'blue' ? 'bg-white/20' : 'bg-slate-50'}`}>
            <Icon className="w-6 h-6" />
          </div>
          <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
            color === 'blue' ? 'bg-white/20 text-white' : 'bg-green-50 text-green-700'
          }`}>
            {trend}
          </span>
        </div>
        <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${color === 'blue' ? 'text-white/60' : 'text-slate-400'}`}>{label}</p>
        <h3 className={`text-3xl font-black tracking-tighter ${color === 'blue' ? 'text-white' : 'text-slate-900'}`}>{value}</h3>
      </CardContent>
    </Card>
  );
}

function ActionCard({ title, desc, icon: Icon, color }: any) {
  const styles: any = {
    blue: 'hover:ring-blue-500/30 hover:bg-blue-50/50',
    emerald: 'hover:ring-emerald-500/30 hover:bg-emerald-50/50',
    amber: 'hover:ring-amber-500/30 hover:bg-amber-50/50'
  };
  const iconStyles: any = {
    blue: 'bg-blue-50 text-blue-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600'
  };

  return (
    <button className={`p-8 rounded-[2rem] bg-white ring-1 ring-slate-200 text-left transition-all group ${styles[color]}`}>
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${iconStyles[color]}`}>
        <Icon className="w-7 h-7" />
      </div>
      <h4 className="text-lg font-black text-slate-900 tracking-tight">{title}</h4>
      <p className="text-sm font-bold text-slate-400 leading-relaxed mt-2">{desc}</p>
    </button>
  );
}
