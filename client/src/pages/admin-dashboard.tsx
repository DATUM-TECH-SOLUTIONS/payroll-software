import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Calendar, DollarSign, TrendingUp, MapPin, 
  Download, Upload, FileText, LayoutDashboard, LogOut, Menu, X, Factory, Activity, ChevronRight, Plus, User as UserIcon, Trash2, Edit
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
import { generatePayslipPDF } from '@/lib/pdf-generator';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

export default function AdminDashboard() {
  const { user, summary, employees, payroll, fetchDashboardData, logout } = useAppStore();
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState('overview');
  const [costFilter, setCostFilter] = useState('monthly');
  const [showOnboardModal, setShowOnboardModal] = useState(false);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
    } else {
      fetchDashboardData();
    }
  }, [user]);

  if (!summary) return <div className="h-screen flex items-center justify-center font-bold text-slate-400 animate-pulse">Initializing Factory Console...</div>;

  const chartData = costFilter === 'monthly' ? summary.deptCost : summary.deptCost.map((d: any) => ({ ...d, cost: d.cost * 12 }));

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* Sidebar - Mobile Responsive */}
      <aside className="w-20 lg:w-72 bg-white border-r border-slate-200 flex flex-col transition-all duration-300">
        <div className="p-4 lg:p-8 flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200 flex-shrink-0">
            <Factory className="w-6 h-6 text-white" />
          </div>
          <div className="hidden lg:block">
            <h1 className="text-xl font-black text-slate-900 tracking-tight">FactoryPro</h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Enterprise Console</p>
          </div>
        </div>

        <nav className="flex-1 px-2 lg:px-4 space-y-1">
          <SidebarBtn active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon={LayoutDashboard} label="Operations" />
          <SidebarBtn active={activeTab === 'employees'} onClick={() => setActiveTab('employees')} icon={Users} label="Workers" />
          <SidebarBtn active={activeTab === 'payroll'} onClick={() => setActiveTab('payroll')} icon={DollarSign} label="Payroll" />
          <SidebarBtn active={activeTab === 'biometrics'} onClick={() => setActiveTab('biometrics')} icon={Activity} label="Bio Logs" />
          <div className="hidden lg:block pt-8 pb-2 px-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Configuration</p>
          </div>
          <SidebarBtn active={activeTab === 'outlets'} onClick={() => setActiveTab('outlets')} icon={MapPin} label="Units" />
        </nav>

        <div className="p-4 lg:p-6 border-t border-slate-100">
          <button onClick={() => { logout(); navigate('/'); }} className="w-full flex items-center justify-center lg:justify-start gap-3 px-2 lg:px-4 py-3 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all font-bold text-sm">
            <LogOut className="w-5 h-5" /> <span className="hidden lg:block">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 lg:px-10 flex items-center justify-between sticky top-0 z-20">
          <h2 className="text-lg lg:text-xl font-black text-slate-900 capitalize tracking-tight">{activeTab.replace('-', ' ')}</h2>
          <div className="flex items-center gap-2 lg:gap-6">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-black text-slate-900">{user?.name}</p>
              <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Live
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-slate-400" />
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-10 space-y-6 lg:space-y-10">
          {activeTab === 'overview' && (
            <>
              {/* Stats Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
                <StatCard label="Monthly Payroll" value={`₹${summary.monthlyCost.toLocaleString()}`} icon={DollarSign} color="blue" trend="+14% vs LY" />
                <StatCard label="Total Staff" value={summary.totalEmployees} icon={Users} color="indigo" trend="4 Units Active" />
                <StatCard label="Daily Burn" value={`₹${summary.dailyCost.toLocaleString()}`} icon={Activity} color="emerald" trend="-2% vs PM" />
                <StatCard label="Annual Est." value={`₹${(summary.yearlyCost/1000000).toFixed(1)}M`} icon={TrendingUp} color="amber" />
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
                <Card className="lg:col-span-2 border-none shadow-sm ring-1 ring-slate-200 rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden">
                  <CardHeader className="p-4 lg:p-8 flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-base lg:text-lg font-black text-slate-900">Cost Analysis</CardTitle>
                      <CardDescription className="text-[10px] lg:text-xs font-bold uppercase tracking-widest text-slate-400">Expenditure Tracking</CardDescription>
                    </div>
                    <div className="flex bg-slate-100 p-1 rounded-xl">
                      <button onClick={() => setCostFilter('monthly')} className={`px-3 py-1.5 text-[10px] font-black uppercase rounded-lg transition-all ${costFilter === 'monthly' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>Monthly</button>
                      <button onClick={() => setCostFilter('yearly')} className={`px-3 py-1.5 text-[10px] font-black uppercase rounded-lg transition-all ${costFilter === 'yearly' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>Yearly</button>
                    </div>
                  </CardHeader>
                  <CardContent className="h-[300px] lg:h-[350px] px-2 lg:px-8 pb-4 lg:pb-8">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} tickFormatter={v => `₹${v/1000}k`} />
                        <Tooltip contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                        <Area type="monotone" dataKey="cost" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorCost)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-sm ring-1 ring-slate-200 rounded-[1.5rem] lg:rounded-[2rem]">
                  <CardHeader className="p-4 lg:p-8">
                    <CardTitle className="text-base lg:text-lg font-black text-slate-900">Workforce</CardTitle>
                    <CardDescription className="text-[10px] lg:text-xs font-bold uppercase tracking-widest text-slate-400">Employee Type Split</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[300px] lg:h-[350px] flex flex-col items-center justify-center p-4 lg:p-8">
                    <ResponsiveContainer width="100%" height="200px">
                      <PieChart>
                        <Pie 
                          data={summary.staffByType.filter((d: any) => d.value > 0)} 
                          innerRadius={65} 
                          outerRadius={90} 
                          paddingAngle={8} 
                          dataKey="value"
                        >
                          {summary.staffByType.map((entry: any, index: number) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="w-full mt-6 lg:mt-10 grid grid-cols-3 gap-2 lg:gap-4">
                      {summary.staffByType.map((d: any, i: number) => (
                        <div key={i} className="text-center">
                          <p className="text-[8px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{d.name}</p>
                          <p className="text-lg lg:text-2xl font-black" style={{ color: COLORS[i] }}>{d.value}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}

          {activeTab === 'employees' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2">
                <div>
                  <h3 className="text-xl lg:text-2xl font-black text-slate-900 tracking-tight">Worker Registry</h3>
                  <p className="text-xs lg:text-sm font-bold text-slate-400 uppercase tracking-widest">Active Staff Profiles</p>
                </div>
                <Button onClick={() => setShowOnboardModal(true)} className="h-12 lg:h-14 px-6 lg:px-8 bg-blue-600 hover:bg-blue-700 rounded-2xl font-black shadow-xl shadow-blue-200 gap-3">
                  <Plus className="w-5 h-5" /> <span className="text-sm">Onboard Worker</span>
                </Button>
              </div>

              <Card className="border-none shadow-sm ring-1 ring-slate-200 rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-slate-50/50">
                      <TableRow className="h-16">
                        <TableHead className="font-black text-slate-900 pl-4 lg:pl-8">Code</TableHead>
                        <TableHead className="font-black text-slate-900">Worker Detail</TableHead>
                        <TableHead className="font-black text-slate-900 hidden md:table-cell">Type</TableHead>
                        <TableHead className="font-black text-slate-900 hidden lg:table-cell">Deployment</TableHead>
                        <TableHead className="text-right font-black text-slate-900 pr-4 lg:pr-8">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {employees.map((emp) => (
                        <TableRow key={emp.id} className="h-24 hover:bg-slate-50/50 transition-colors">
                          <TableCell className="pl-4 lg:pl-8">
                            <Badge variant="outline" className="font-black text-blue-600 border-blue-100 bg-blue-50/50 px-2 lg:px-3 py-1 rounded-lg text-[10px] lg:text-xs">{emp.employee_code}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="font-black text-slate-900 text-sm lg:text-base">{emp.name}</div>
                            <div className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest">{emp.position}</div>
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            <Badge className={`rounded-lg px-2 lg:px-3 py-1 text-[10px] font-black uppercase tracking-widest ${
                              emp.salary_type === 'MONTHLY' ? 'bg-blue-100 text-blue-700' :
                              emp.salary_type === 'DAILY' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                            }`}>
                              {emp.salary_type}
                            </Badge>
                          </TableCell>
                          <TableCell className="hidden lg:table-cell">
                            <div className="flex items-center gap-2 text-[10px] lg:text-xs font-bold text-slate-600 uppercase tracking-widest">
                              <MapPin className="w-3.5 h-3.5 text-slate-300" /> {emp.outlet}
                            </div>
                            <div className="text-[8px] lg:text-[10px] font-bold text-slate-400 mt-1">{emp.department}</div>
                          </TableCell>
                          <TableCell className="text-right pr-4 lg:pr-8">
                            <div className="flex justify-end gap-1">
                              <Button variant="ghost" size="icon" onClick={() => {
                                const slip = payroll.find(p => p.employee_id === emp.id) || {
                                  month: 'December',
                                  year: 2025,
                                  gross_salary: 45000,
                                  generated_at: new Date().toISOString()
                                };
                                generatePayslipPDF(emp, slip);
                              }} className="rounded-xl hover:bg-blue-50 hover:text-blue-600"><Download className="w-4 h-4" /></Button>
                              <Button variant="ghost" size="icon" className="rounded-xl hover:bg-slate-50 text-slate-400"><Edit className="w-4 h-4" /></Button>
                              <Button variant="ghost" size="icon" className="rounded-xl hover:bg-red-50 text-red-600"><Trash2 className="w-4 h-4" /></Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'payroll' && (
            <Card className="p-10 text-center border-none shadow-sm ring-1 ring-slate-200 rounded-[2rem]">
              <DollarSign className="w-16 h-16 text-slate-200 mx-auto mb-6" />
              <h3 className="text-xl font-black text-slate-900">Payroll Records</h3>
              <p className="text-slate-400 font-bold mt-2">Comprehensive history of all factory disbursements</p>
            </Card>
          )}

          {activeTab === 'biometrics' && (
            <Card className="p-10 text-center border-none shadow-sm ring-1 ring-slate-200 rounded-[2rem]">
              <Activity className="w-16 h-16 text-slate-200 mx-auto mb-6" />
              <h3 className="text-xl font-black text-slate-900">Biometric Logs</h3>
              <p className="text-slate-400 font-bold mt-2">Real-time sync from cloud attendance terminals</p>
            </Card>
          )}

          {activeTab === 'outlets' && (
            <Card className="p-10 text-center border-none shadow-sm ring-1 ring-slate-200 rounded-[2rem]">
              <MapPin className="w-16 h-16 text-slate-200 mx-auto mb-6" />
              <h3 className="text-xl font-black text-slate-900">Factory Units</h3>
              <p className="text-slate-400 font-bold mt-2">Management of multi-location factory operations</p>
            </Card>
          )}
        </div>
      </main>

      {/* Onboarding Modal Mockup */}
      <AnimatePresence>
        {showOnboardModal && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-2xl p-8 lg:p-12 shadow-2xl relative"
            >
              <button onClick={() => setShowOnboardModal(false)} className="absolute top-8 right-8 p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-all"><X className="w-6 h-6" /></button>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Onboard Worker</h2>
              <p className="text-slate-400 font-bold uppercase text-xs tracking-widest mb-10">Add new profile to registry</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Name</label>
                  <input type="text" className="w-full h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl font-bold focus:ring-2 focus:ring-blue-500 transition-all outline-none" placeholder="e.g. Rajesh Kumar" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Worker Code</label>
                  <input type="text" className="w-full h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl font-bold focus:ring-2 focus:ring-blue-500 transition-all outline-none" placeholder="FP-00XX" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Payment Type</label>
                  <select className="w-full h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl font-bold focus:ring-2 focus:ring-blue-500 transition-all outline-none">
                    <option>MONTHLY</option>
                    <option>DAILY</option>
                    <option>HOURLY</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Unit Deployment</label>
                  <select className="w-full h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl font-bold focus:ring-2 focus:ring-blue-500 transition-all outline-none">
                    <option>Main Assembly Unit</option>
                    <option>Textile Processing Unit</option>
                    <option>Quality Control Lab</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setShowOnboardModal(false)} className="flex-1 h-14 rounded-2xl font-black text-slate-500">Cancel</Button>
                <Button onClick={() => setShowOnboardModal(false)} className="flex-[2] h-14 bg-blue-600 hover:bg-blue-700 rounded-2xl font-black shadow-xl shadow-blue-200">Register Worker</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SidebarBtn({ active, icon: Icon, label, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-center lg:justify-start gap-4 px-2 lg:px-5 py-4 rounded-2xl transition-all duration-300 group ${
        active 
          ? 'bg-blue-600 text-white shadow-2xl shadow-blue-200' 
          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-bold'
      }`}
    >
      <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${active ? 'text-white' : 'text-slate-300'}`} />
      <span className={`hidden lg:block text-sm tracking-tight ${active ? 'font-black' : 'font-bold'}`}>{label}</span>
    </button>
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
