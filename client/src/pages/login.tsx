import { useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { 
  Building2, Shield, User, Eye, EyeOff, LogIn, Factory
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppStore } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const [, navigate] = useLocation();
  const { login, loading, error } = useAppStore();
  const { toast } = useToast();
  
  const [adminCreds, setAdminCreds] = useState({ email: 'admin@factory.com', password: 'admin123' });
  const [empCreds, setEmpCreds] = useState({ id: 'EMP001', password: 'password123' });
  const [showPassword, setShowPassword] = useState(false);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login('admin', adminCreds.email, adminCreds.password);
    if (success) {
      toast({ title: 'Welcome Admin', description: 'Accessing factory dashboard...' });
      navigate('/admin');
    } else {
      toast({ title: 'Login Failed', description: 'Invalid admin credentials', variant: 'destructive' });
    }
  };

  const handleEmpLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login('employee', empCreds.id, empCreds.password);
    if (success) {
      toast({ title: 'Welcome Back', description: 'Accessing employee portal...' });
      navigate('/employee');
    } else {
      toast({ title: 'Login Failed', description: 'Invalid employee ID or password', variant: 'destructive' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <div className="absolute top-0 left-0 w-full h-1 bg-blue-600" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-900 text-white shadow-xl mb-4">
            <Factory className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">FactoryPro</h1>
          <p className="text-slate-500 font-medium">Enterprise Payroll Management</p>
        </div>

        <Card className="border-slate-200 shadow-2xl shadow-slate-200/50">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-bold">Sign In</CardTitle>
            <CardDescription>Select your access portal to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="admin" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 bg-slate-100 p-1 rounded-xl">
                <TabsTrigger value="admin" className="rounded-lg font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  <Shield className="w-4 h-4 mr-2" /> Admin
                </TabsTrigger>
                <TabsTrigger value="employee" className="rounded-lg font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  <User className="w-4 h-4 mr-2" /> Employee
                </TabsTrigger>
              </TabsList>

              <TabsContent value="admin">
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Admin Email</Label>
                    <Input 
                      className="h-12 rounded-xl border-slate-200 focus:ring-blue-500"
                      type="email" 
                      value={adminCreds.email}
                      onChange={e => setAdminCreds({...adminCreds, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Security Key</Label>
                    <div className="relative">
                      <Input 
                        className="h-12 rounded-xl border-slate-200 focus:ring-blue-500"
                        type={showPassword ? 'text' : 'password'}
                        value={adminCreds.password}
                        onChange={e => setAdminCreds({...adminCreds, password: e.target.value})}
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <Button type="submit" disabled={loading} className="w-full h-12 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold shadow-lg shadow-blue-200">
                    {loading ? "Verifying..." : "Access Admin Console"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="employee">
                <form onSubmit={handleEmpLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Employee ID</Label>
                    <Input 
                      className="h-12 rounded-xl border-slate-200 focus:ring-blue-500"
                      value={empCreds.id}
                      onChange={e => setEmpCreds({...empCreds, id: e.target.value.toUpperCase()})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Access Password</Label>
                    <div className="relative">
                      <Input 
                        className="h-12 rounded-xl border-slate-200 focus:ring-blue-500"
                        type={showPassword ? 'text' : 'password'}
                        value={empCreds.password}
                        onChange={e => setEmpCreds({...empCreds, password: e.target.value})}
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <Button type="submit" disabled={loading} className="w-full h-12 bg-slate-900 hover:bg-black rounded-xl font-bold shadow-lg shadow-slate-200">
                    {loading ? "Verifying..." : "Login to Portal"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
        
        <p className="text-center mt-8 text-slate-400 text-sm font-medium">
          Protected by Enterprise Biometric Security
        </p>
      </motion.div>
    </div>
  );
}
