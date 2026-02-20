import { useState, useEffect } from 'react';
import api from '../services/api';
import { 
  User, Lock, Bell, Shield, Save, Mail, 
  Globe, Moon, Smartphone, AlertTriangle
} from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState(null);
  const [settings, setSettings] = useState(null);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [profileRes, settingsRes] = await Promise.all([
          api.get('me/'),
          api.get('settings/')
        ]);
        setProfile(profileRes.data);
        setSettings(settingsRes.data);
      } catch {
        setError('Connection to SCM Engine lost. Please check your backend.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setLoading(true);
    setSuccessMsg('');
    try {
      await api.post('settings/', settings);
      setSuccessMsg("System configuration updated successfully.");
      setTimeout(() => setSuccessMsg(''), 3000); 
    } catch {
      setError('Permission Denied: Only Staff/Superusers can modify regional settings.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !profile) return <div className="p-20 text-center font-black animate-pulse">SYNCHRONIZING ENGINE...</div>;
  if (error) return <div className="m-10 p-6 bg-red-50 border-2 border-red-200 text-red-700 rounded-2xl font-bold flex items-center gap-3">
    <AlertTriangle /> {error}
  </div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20 animate-in fade-in duration-500">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">System Settings</h1>
          <p className="text-slate-500 font-medium text-sm">Hardware: SCM-Core-v1.0 | Status: Online</p>
        </div>
        {successMsg && (
          <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl border border-emerald-200 text-sm font-bold animate-bounce">
            ✓ {successMsg}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* SIDEBAR - Disconnect section removed */}
        <div className="md:col-span-4 lg:col-span-3 space-y-2">
          <TabButton active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon={<User size={18}/>} label="My Profile" />
          <TabButton active={activeTab === 'security'} onClick={() => setActiveTab('security')} icon={<Shield size={18}/>} label="Security" />
          <TabButton active={activeTab === 'notifications'} onClick={() => setActiveTab('notifications')} icon={<Bell size={18}/>} label="Alerts" />
          <TabButton active={activeTab === 'regional'} onClick={() => setActiveTab('regional')} icon={<Globe size={18} />} label="Regional" />
        </div>

        {/* CONTENT */}
        <div className="md:col-span-8 lg:col-span-9">
          {activeTab === 'profile' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-slate-900">User Profile</h3>
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-white font-black">
                  {profile?.username?.[0].toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900">{profile?.username}</p>
                  <p className="text-xs text-slate-500">{profile?.role} Account</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <InputGroup label="Email" value={profile?.email} icon={<Mail size={16}/>} disabled />
                <InputGroup label="Access Level" value={profile?.role} icon={<Shield size={16}/>} disabled />
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Security Keys</h3>
                <div className="flex gap-2">
                  <input type="password" value="************************" disabled className="flex-1 bg-slate-50 p-3 rounded-xl border border-slate-200 text-slate-400 font-mono text-sm" />
                  <button className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold">Revoke</button>
                </div>
                <p className="text-[10px] text-slate-400 mt-2 uppercase font-bold tracking-widest">Master API Key for IoT Gateway</p>
              </div>
              <div className="pt-6 border-t border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Password</h3>
                <button className="text-blue-600 text-sm font-bold hover:underline">Request Reset Link</button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Automation Alerts</h3>
              <ToggleItem title="Critical Stock SMS" checked={settings?.low_stock_alerts} onChange={(v) => handleSettingChange('low_stock_alerts', v)} />
              <ToggleItem title="Order Approval Emails" checked={settings?.new_order_approvals} onChange={(v) => handleSettingChange('new_order_approvals', v)} />
              <div className="mt-6 flex justify-end">
                <SaveButton loading={loading} onClick={handleSave} />
              </div>
            </div>
          )}

          {activeTab === 'regional' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-slate-900">Localization</h3>
              <div className="grid grid-cols-2 gap-4">
                <SelectGroup label="Currency" options={['USD', 'PHP']} value={settings?.currency} onChange={(v) => handleSettingChange('currency', v)} icon={<Globe size={16}/>} />
                <SelectGroup label="Timezone" options={['UTC', 'PHT']} value={settings?.timezone} onChange={(v) => handleSettingChange('timezone', v)} icon={<Moon size={16}/>} />
              </div>
              <div className="flex justify-end">
                <SaveButton loading={loading} onClick={handleSave} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Sub-components
function TabButton({ active, onClick, icon, label }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all ${active ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'}`}>
      {icon} {label}
    </button>
  );
}

function ToggleItem({ title, checked, onChange }) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
      <span className="text-sm font-bold text-slate-700">{title}</span>
      <button onClick={() => onChange(!checked)} className={`w-10 h-5 rounded-full relative transition-colors ${checked ? 'bg-blue-600' : 'bg-slate-300'}`}>
        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${checked ? 'left-6' : 'left-1'}`} />
      </button>
    </div>
  );
}

function SaveButton({ loading, onClick }) {
  return (
    <button onClick={onClick} disabled={loading} className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all disabled:opacity-50">
      {loading ? "PROCESSING..." : "COMMIT CHANGES"}
    </button>
  );
}

function SelectGroup({ label, options, value, icon, onChange }) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</label>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>
        <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500">
          {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
      </div>
    </div>
  );
}

function InputGroup({ label, value, icon, disabled }) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</label>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>
        <input type="text" value={value || ''} disabled={disabled} readOnly className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium text-slate-600" />
      </div>
    </div>
  );
}