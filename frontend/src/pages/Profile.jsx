import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Shield,
  Camera,
  Lock,
  CheckCircle2,
  Save,
  Hospital,
  Smartphone,
  Globe,
  MapPin
} from 'lucide-react';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import Button from '../components/Button';

export default function Profile() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+91 98765 43210',
    address: 'Mumbai, Maharashtra, India',
    hospital: 'Apollo Medical Center'
  });

  const handleUpdate = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Security settings and profile updated successfully!');
    }, 1500);
  };

  return (
    <Layout title="Account Settings">
      <div className="max-w-5xl mx-auto pb-24 space-y-10">
        {/* Profile Header Card */}
        <section className="relative">
          <div className="h-44 grad-hero rounded-[3rem] shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
          </div>

          <div className="px-12 -mt-20 flex flex-col md:flex-row items-end gap-8 relative z-10">
            <div className="relative group">
              <div className="w-40 h-40 bg-white rounded-[2.5rem] p-2 shadow-2xl overflow-hidden ring-8 ring-white">
                <img
                  src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`}
                  className="w-full h-full object-cover rounded-[2rem]"
                />
              </div>
              <button className="absolute bottom-2 right-2 p-3 bg-medBlue text-white rounded-2xl shadow-xl hover:scale-110 transition-transform">
                <Camera className="w-5 h-5" />
              </button>
            </div>

            <div className="pb-4 flex-1">
              <h1 className="text-4xl font-black text-medDark tracking-tight flex items-center gap-3">
                {user?.name}
                <div className="flex items-center gap-1.5 px-3 py-1 bg-medTeal text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-medTeal/20">
                  <Shield className="w-3 h-3" /> Verified {user?.role}
                </div>
              </h1>
              <p className="text-gray-500 font-bold mt-1 uppercase text-xs tracking-[0.2em]">{user?.email}</p>
            </div>

            <button className="mb-6 px-8 py-4 bg-white border border-gray-100 rounded-2xl shadow-xl shadow-slate-200 text-medDark font-black text-sm uppercase tracking-tighter hover:bg-medGrey transition-all flex items-center gap-3">
              <Smartphone className="w-4 h-4 text-medBlue" /> Download Health ID
            </button>
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Navigation Cards */}
          <div className="space-y-6">
            {[
              { label: 'Personal Information', icon: <User className="w-5 h-5" />, active: true },
              { label: 'Security & 2FA', icon: <Lock className="w-5 h-5" />, active: false },
              { label: 'Linked Accounts', icon: <Globe className="w-5 h-5" />, active: false },
              { label: 'Privacy Settings', icon: <Shield className="w-5 h-5" />, active: false },
            ].map((nav, i) => (
              <button
                key={i}
                className={`w-full flex items-center gap-4 p-6 rounded-[2rem] transition-all font-black text-sm uppercase tracking-tight text-left ${nav.active ? 'bg-medBlue text-white shadow-xl shadow-medBlue/20 scale-105' : 'bg-white text-gray-400 hover:text-medDark hover:bg-medGrey border border-gray-50'}`}
              >
                {nav.icon} {nav.label}
              </button>
            ))}
          </div>

          {/* Form Section */}
          <div className="lg:col-span-2 space-y-10">
            <section className="glass p-10 rounded-[3rem] border-white/50 shadow-2xl shadow-medBlue/5">
              <h3 className="text-xl font-black text-medDark mb-8 flex items-center gap-3 italic">
                <CheckCircle2 className="w-6 h-6 text-medTeal" /> Profile Details
              </h3>

              <form onSubmit={handleUpdate} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Full Identity Name</label>
                    <div className="relative group">
                      <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-medBlue transition-all" />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-14 pr-6 py-4 rounded-[1.5rem] bg-medGrey/30 border-none focus:ring-4 focus:ring-medBlue/10 font-bold text-medDark"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Contact Number</label>
                    <div className="relative group">
                      <Smartphone className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-medBlue transition-all" />
                      <input
                        type="text"
                        value={formData.phone}
                        className="w-full pl-14 pr-6 py-4 rounded-[1.5rem] bg-medGrey/30 border-none focus:ring-4 focus:ring-medBlue/10 font-bold text-medDark"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Primary Healthcare Provider</label>
                  <div className="relative group">
                    <Hospital className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-medBlue transition-all" />
                    <input
                      type="text"
                      value={formData.hospital}
                      className="w-full pl-14 pr-6 py-4 rounded-[1.5rem] bg-medGrey/30 border-none focus:ring-4 focus:ring-medBlue/10 font-bold text-medDark"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Current Residential Address</label>
                  <div className="relative group">
                    <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-medBlue transition-all" />
                    <input
                      type="text"
                      value={formData.address}
                      className="w-full pl-14 pr-6 py-4 rounded-[1.5rem] bg-medGrey/30 border-none focus:ring-4 focus:ring-medBlue/10 font-bold text-medDark"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-50 flex justify-end">
                  <Button
                    type="submit"
                    loading={loading}
                    className="px-12 py-4 rounded-2xl font-black shadow-xl shadow-medBlue/20 flex items-center gap-2"
                  >
                    <Save className="w-5 h-5" /> Save Changes
                  </Button>
                </div>
              </form>
            </section>

            <div className="grad-hero p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:scale-125 transition-transform duration-700"></div>
              <h4 className="text-2xl font-black mb-4 italic">Security Level: Maximum</h4>
              <p className="text-white/60 text-sm font-medium leading-relaxed italic mb-8">
                Your profile data is protected by biometric encryption and multi-factor authentication.
              </p>
              <button className="px-8 py-3 bg-white text-medBlue font-black text-xs uppercase tracking-widest rounded-full shadow-lg hover:scale-105 transition-all">
                Update Security
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
