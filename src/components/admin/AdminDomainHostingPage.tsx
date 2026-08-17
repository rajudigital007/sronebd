import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Globe, 
  Server, 
  ShieldCheck, 
  Copy, 
  Check, 
  ExternalLink, 
  Terminal, 
  FileCode, 
  HardDrive, 
  CheckCircle2, 
  HelpCircle,
  ArrowRight,
  Sparkles,
  Lock,
  Download,
  AlertCircle,
  Mail,
  Zap,
  Sliders,
  Compass
} from 'lucide-react';

export const AdminDomainHostingPage: React.FC = () => {
  const { storeSettings, updateStoreSettings } = useShop();

  const [domainInput, setDomainInput] = useState('digitialstore.work');
  const [serverIpInput, setServerIpInput] = useState('162.241.25.108');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'namecheap' | 'cpanel' | 'dns' | 'vps' | 'security'>('namecheap');
  const [namecheapMethod, setNamecheapMethod] = useState<'advanced_dns' | 'custom_dns' | 'email_forward'>('advanced_dns');
  const [customNs1, setCustomNs1] = useState('ns1.yourhosting.com');
  const [customNs2, setCustomNs2] = useState('ns2.yourhosting.com');
  const [forwardEmail, setForwardEmail] = useState('rajudigital007@gmail.com');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const htaccessCode = `# SR One BD - React SPA Routing & HTTPS Redirect
RewriteEngine On
RewriteBase /

# 1. Force HTTPS (SSL)
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# 2. Prevent directory listing
Options -Indexes

# 3. Handle React Single Page Application (SPA) routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
`;

  const nginxCode = `server {
    listen 80;
    server_name ${domainInput} www.${domainInput};
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name ${domainInput} www.${domainInput};

    ssl_certificate /etc/letsencrypt/live/${domainInput}/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/${domainInput}/privkey.pem;

    root /var/www/${domainInput}/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Optional Backend API Proxy
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}`;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-orange-600/10 text-orange-600 flex items-center justify-center font-bold">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <span>Namecheap ডোমেইন ও হোস্টিং সেটআপ সেন্টার</span>
                <span className="bg-orange-100 text-orange-800 text-[10px] px-2 py-0.5 rounded-full font-black border border-orange-200">
                  Namecheap Special
                </span>
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Namecheap থেকে কেনা ডোমেইনে আপনার ই-কমার্স ওয়েবসাইট এবং অ্যাডমিন প্যানেল সক্রিয় করার এ-টু-জেড সহজ গাইড
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://ap.www.namecheap.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#de3723] hover:bg-[#c92f1d] text-white shadow-xs transition-colors cursor-pointer"
          >
            <span>Namecheap ড্যাশবোর্ড ওপেন করুন</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Domain Quick Connect Bar */}
      <div className="bg-gradient-to-br from-[#0f2744] via-[#1e293b] to-[#de3723]/90 text-white p-6 rounded-2xl shadow-md space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-extrabold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              আপনার Namecheap ডোমেইন ও সার্ভার IP লিখুন
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              নিচে আপনার ডোমেইন ও হোস্টিং সার্ভার IP দিলে Namecheap-এর জন্য সঠিক DNS রেকর্ড স্বয়ংক্রিয়ভাবে তৈরি হবে:
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div>
              <span className="block text-[10px] text-slate-300 mb-1 font-semibold">ডোমেইন নাম (Domain)</span>
              <input
                type="text"
                value={domainInput}
                onChange={(e) => setDomainInput(e.target.value.toLowerCase().trim())}
                placeholder="sronebd.com"
                className="px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 text-xs font-mono w-44 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            <div>
              <span className="block text-[10px] text-slate-300 mb-1 font-semibold">সার্ভার আইপি (Hosting Server IP)</span>
              <input
                type="text"
                value={serverIpInput}
                onChange={(e) => setServerIpInput(e.target.value.trim())}
                placeholder="162.241.25.108"
                className="px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 text-xs font-mono w-40 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            <div className="pt-4">
              <button
                onClick={() => {
                  setSaveSuccess(true);
                  setTimeout(() => setSaveSuccess(false), 2500);
                }}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-xl text-xs shadow-xs cursor-pointer transition-all"
              >
                রেকর্ড আপডেট করুন
              </button>
            </div>
          </div>
        </div>

        {saveSuccess && (
          <div className="bg-emerald-500/20 border border-emerald-400 text-emerald-100 px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Namecheap রেকর্ড প্রস্তুত করা হয়েছে: {domainInput} → IP: {serverIpInput}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1 text-xs">
          <div className="bg-white/10 rounded-xl p-3 border border-white/10">
            <div className="text-slate-300 text-[11px]">মেইন ওয়েবসাইট লিঙ্ক</div>
            <div className="font-mono font-bold text-white mt-0.5 truncate">https://{domainInput}</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3 border border-white/10">
            <div className="text-slate-300 text-[11px]">অ্যাডমিন কন্ট্রোল লিঙ্ক</div>
            <div className="font-mono font-bold text-amber-300 mt-0.5 truncate">https://{domainInput}/admin</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3 border border-white/10">
            <div className="text-slate-300 text-[11px]">SSL সিকিউরিটি</div>
            <div className="font-bold text-emerald-400 mt-0.5 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> PositiveSSL / HTTPS
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
        {[
          { id: 'namecheap', label: '🟠 Namecheap সংযোগ গাইড', icon: Zap },
          { id: 'cpanel', label: '১. cPanel ফাইল আপলোড (.htaccess)', icon: HardDrive },
          { id: 'dns', label: '২. জেনারেল DNS টেবিল', icon: Globe },
          { id: 'vps', label: '৩. VPS / Nginx সার্ভার', icon: Server },
          { id: 'security', label: '৪. ব্যাকআপ ও সিকিউরিটি', icon: Lock },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab: Dedicated Namecheap Wizard */}
      {activeTab === 'namecheap' && (
        <div className="space-y-6">
          
          {/* Method Selector */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div>
              <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#de3723]" />
                Namecheap ডোমেইন ব্যবহারের পদ্ধতি নির্বাচন করুন
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                আপনি কীভাবে Namecheap ডোমেইনটি আপনার হোস্টিংয়ের সাথে যুক্ত করতে চান?
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <button
                onClick={() => setNamecheapMethod('advanced_dns')}
                className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                  namecheapMethod === 'advanced_dns'
                    ? 'border-[#de3723] bg-orange-50/40 ring-2 ring-orange-500/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-extrabold text-xs text-slate-900">পদ্ধতি ১: Advanced DNS</span>
                  {namecheapMethod === 'advanced_dns' && <Check className="w-4 h-4 text-[#de3723]" />}
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Namecheap BasicDNS রেখে সরাসরি <strong>A Record</strong> ও <strong>CNAME</strong> বসিয়ে হোস্টিংয়ের সাথে কানেক্ট করুন (সবচেয়ে জনপ্রিয়)।
                </p>
              </button>

              <button
                onClick={() => setNamecheapMethod('custom_dns')}
                className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                  namecheapMethod === 'custom_dns'
                    ? 'border-[#de3723] bg-orange-50/40 ring-2 ring-orange-500/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-extrabold text-xs text-slate-900">পদ্ধতি ২: Custom Nameservers</span>
                  {namecheapMethod === 'custom_dns' && <Check className="w-4 h-4 text-[#de3723]" />}
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  হোস্টিং প্রোভাইডারের নেমসার্ভার (<code className="font-mono text-[10px]">ns1.yourhost.com</code>) বসিয়ে সম্পূর্ণ cPanel দিয়ে নিয়ন্ত্রণ করুন।
                </p>
              </button>

              <button
                onClick={() => setNamecheapMethod('email_forward')}
                className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                  namecheapMethod === 'email_forward'
                    ? 'border-[#de3723] bg-orange-50/40 ring-2 ring-orange-500/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-extrabold text-xs text-slate-900">পদ্ধতি ৩: Free Email Forwarding</span>
                  {namecheapMethod === 'email_forward' && <Check className="w-4 h-4 text-[#de3723]" />}
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  ডোমেইন ইমেইল (<code className="font-mono text-[10px]">info@{domainInput}</code>) তৈরি করে সরাসরি আপনার জিমেইলে ফরওয়ার্ড করুন।
                </p>
              </button>
            </div>
          </div>

          {/* Detailed Guide based on method */}
          {namecheapMethod === 'advanced_dns' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">
                      Namecheap Advanced DNS-এ রেকর্ড বসানোর ৪টি ধাপ:
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      নিচের রেকর্ডগুলো Namecheap অ্যাকাউন্টে গিয়ে <span className="font-bold text-slate-700">Advanced DNS</span> ট্যাবে পেস্ট করুন:
                    </p>
                  </div>
                  <a 
                    href="https://ap.www.namecheap.com/domains/domaincontrolpanel"
                    target="_blank" 
                    rel="noreferrer"
                    className="px-3.5 py-1.5 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
                  >
                    <span>Namecheap ডোমেইন লিস্ট</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Visual Walkthrough */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="font-bold text-[#de3723]">ধাপ ১</span>
                  <div className="font-bold text-slate-800">Domain List এ যান</div>
                  <p className="text-[11px] text-slate-500">Namecheap লগইন করে বাম মেনু থেকে Domain List-এ ক্লিক করুন।</p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="font-bold text-[#de3723]">ধাপ ২</span>
                  <div className="font-bold text-slate-800">Manage বাটনে ক্লিক</div>
                  <p className="text-[11px] text-slate-500">আপনার ডোমেইনের (<code className="text-rose-600 font-mono font-bold">{domainInput}</code>) ডানে <strong>MANAGE</strong> চাপুন।</p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="font-bold text-[#de3723]">ধাপ ৩</span>
                  <div className="font-bold text-slate-800">Advanced DNS ট্যাবে যান</div>
                  <p className="text-[11px] text-slate-500">উপরে থাকা ট্যাবগুলো থেকে <strong>Advanced DNS</strong> সিলেক্ট করুন।</p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="font-bold text-[#de3723]">ধাপ ৪</span>
                  <div className="font-bold text-slate-800">Add New Record দিন</div>
                  <p className="text-[11px] text-slate-500">নিচের টেবিল অনুযায়ী A Record এবং CNAME রেকর্ড সেভ করুন।</p>
                </div>
              </div>

              {/* Exact Copyable Table */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider">
                    Namecheap-এর জন্য প্রস্তুতকৃত DNS রেকর্ডস:
                  </h4>
                  <span className="text-[11px] text-slate-500">ডানে থাকা বাটন চেপে ১-ক্লিকে কপি করুন</span>
                </div>

                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-xs text-left border-collapse font-mono">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 font-sans">
                        <th className="p-3">Type</th>
                        <th className="p-3">Host</th>
                        <th className="p-3">Value / IP Address</th>
                        <th className="p-3">TTL</th>
                        <th className="p-3 text-right">কপি করুন</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {/* A Record */}
                      <tr className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-rose-600 font-sans">A Record</td>
                        <td className="p-3 font-bold">@</td>
                        <td className="p-3 text-slate-900 font-bold bg-amber-50/80">{serverIpInput}</td>
                        <td className="p-3 text-slate-500">Automatic</td>
                        <td className="p-3 text-right font-sans">
                          <button
                            onClick={() => copyToClipboard(serverIpInput, 'nc-a')}
                            className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-[11px] font-bold cursor-pointer inline-flex items-center gap-1"
                          >
                            {copiedId === 'nc-a' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedId === 'nc-a' ? 'কপি হয়েছে!' : 'IP কপি'}</span>
                          </button>
                        </td>
                      </tr>

                      {/* CNAME Record */}
                      <tr className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-blue-600 font-sans">CNAME Record</td>
                        <td className="p-3 font-bold">www</td>
                        <td className="p-3 text-slate-800 font-semibold">{domainInput}.</td>
                        <td className="p-3 text-slate-500">Automatic</td>
                        <td className="p-3 text-right font-sans">
                          <button
                            onClick={() => copyToClipboard(`${domainInput}.`, 'nc-cname')}
                            className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-[11px] font-bold cursor-pointer inline-flex items-center gap-1"
                          >
                            {copiedId === 'nc-cname' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedId === 'nc-cname' ? 'কপি হয়েছে!' : 'কপি'}</span>
                          </button>
                        </td>
                      </tr>

                      {/* Admin Subdomain (Optional) */}
                      <tr className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-purple-600 font-sans">CNAME Record (ঐচ্ছিক)</td>
                        <td className="p-3 font-bold">admin</td>
                        <td className="p-3 text-slate-800 font-semibold">{domainInput}.</td>
                        <td className="p-3 text-slate-500">Automatic</td>
                        <td className="p-3 text-right font-sans">
                          <button
                            onClick={() => copyToClipboard(`${domainInput}.`, 'nc-admin')}
                            className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-[11px] font-bold cursor-pointer inline-flex items-center gap-1"
                          >
                            {copiedId === 'nc-admin' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedId === 'nc-admin' ? 'কপি হয়েছে!' : 'কপি'}</span>
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Namecheap Parking Warning */}
              <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl text-xs text-orange-900 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong>গুরুত্বপূর্ণ টিপস:</strong> Namecheap-এ যদি পূর্বে কোনো <code className="font-mono font-bold bg-orange-100 px-1 rounded">URL Redirect Record</code> অথবা <code className="font-mono font-bold bg-orange-100 px-1 rounded">Parking Page</code> রেকর্ড থেকে থাকে, তবে ডিলিট আইকনে চেপে সেগুলো মুছে দিন যাতে আপনার নতুন ওয়েবসাইট কোনো বাধা ছাড়াই লোড হতে পারে।
                </div>
              </div>
            </div>
          )}

          {/* Method 2: Custom Nameservers */}
          {namecheapMethod === 'custom_dns' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
              <div>
                <h3 className="font-extrabold text-base text-slate-900">
                  Namecheap Custom Nameservers সেটআপ (cPanel হোস্টিং এর জন্য)
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  যদি আপনার হোস্টিং প্রোভাইডার আপনাকে নির্দিষ্ট Nameserver দিয়ে থাকে (যেমন: DianaHost, ExonHost, Hostinger ইত্যাদি):
                </p>
              </div>

              <div className="space-y-4 text-xs">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                  <div className="font-bold text-slate-800">
                    ১. Namecheap Dashboard → Domain List → <span className="text-rose-600 font-bold">MANAGE</span> এ যান।
                  </div>
                  <div className="font-bold text-slate-800">
                    ২. <strong>NAMESERVERS</strong> ড্রপডাউন থেকে <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-bold">Custom DNS</span> সিলেক্ট করুন।
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Nameserver 1</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={customNs1}
                          onChange={(e) => setCustomNs1(e.target.value)}
                          className="w-full h-9 px-3 bg-white border border-slate-200 rounded-xl font-mono text-xs"
                        />
                        <button
                          onClick={() => copyToClipboard(customNs1, 'ns1')}
                          className="px-3 bg-slate-900 text-white rounded-xl font-bold"
                        >
                          {copiedId === 'ns1' ? 'কপি!' : 'কপি'}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Nameserver 2</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={customNs2}
                          onChange={(e) => setCustomNs2(e.target.value)}
                          className="w-full h-9 px-3 bg-white border border-slate-200 rounded-xl font-mono text-xs"
                        />
                        <button
                          onClick={() => copyToClipboard(customNs2, 'ns2')}
                          className="px-3 bg-slate-900 text-white rounded-xl font-bold"
                        >
                          {copiedId === 'ns2' ? 'কপি!' : 'কপি'}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="text-slate-600 text-[11px] pt-1">
                    ৩. সবুজ টিক (Save Checkmark) বাটনে ক্লিক করে সেভ করুন। ২০-৩০ মিনিটের মধ্যে ডোমেইন হোস্টিংয়ের সাথে সক্রিয় হয়ে যাবে।
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Method 3: Email Forwarding */}
          {namecheapMethod === 'email_forward' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-[#de3723]" />
                  Namecheap Free Email Forwarding সেটআপ
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  কোনো পেইড ইমেইল হোস্টিং ছাড়া সম্পূর্ণ ফ্রিতে আপনার ব্র্যান্ড ইমেইল চালু করুন:
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                    <span className="text-[11px] text-slate-500 block mb-1">ব্র্যান্ড ইমেইল (Domain Alias)</span>
                    <div className="font-mono font-bold text-rose-600 text-sm">support@{domainInput}</div>
                    <div className="font-mono font-bold text-blue-600 text-sm mt-1">order@{domainInput}</div>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                    <span className="text-[11px] text-slate-500 block mb-1">ফরওয়ার্ড হবে আপনার জিমেইলে (Forward To)</span>
                    <div className="font-mono font-bold text-slate-900 text-sm">{forwardEmail}</div>
                  </div>
                </div>

                <div className="space-y-2 pt-1 text-slate-700 leading-relaxed">
                  <div className="font-bold">কীভাবে সক্রিয় করবেন:</div>
                  <ol className="list-decimal list-inside space-y-1 text-slate-600 pl-2">
                    <li>Namecheap ড্যাশবোর্ডে গিয়ে <strong>Domain</strong> ট্যাবে নিচে স্ক্রোল করে <strong>REDIRECT EMAIL</strong> সেকশনে যান।</li>
                    <li><strong>Add Forwarder</strong> বাটনে চাপুন।</li>
                    <li>Alias বক্সে লিখুন <code className="font-bold text-slate-900 font-mono">support</code> এবং Forward to বক্সে আপনার জিমেইল অ্যাড্রেস <code className="font-bold text-slate-900 font-mono">{forwardEmail}</code> দিন।</li>
                    <li>সেভ করলেই গ্রাহকের পাঠানো সব ইমেইল সরাসরি আপনার জিমেইল ইনবক্সে চলে আসবে!</li>
                  </ol>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* Tab: cPanel File Upload */}
      {activeTab === 'cpanel' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                <HardDrive className="w-5 h-5 text-rose-600" />
                cPanel হোস্টিংয়ে ওয়েবসাইট ও অ্যাডমিন প্যানেল আপলোড গাইড
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                cPanel শেয়ার্ড হোস্টিং বা ক্লাউড হোস্টিংয়ে ওয়েবসাইট লাইভ করার নিয়মাবলী:
              </p>
            </div>

            {/* Step 1 */}
            <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-bold flex items-center justify-center">১</span>
                <h4 className="font-bold text-xs text-slate-900">প্রোডাকশন ফাইল বিল্ড (Production Build) তৈরি করা</h4>
              </div>
              <p className="text-xs text-slate-600 pl-8 leading-relaxed">
                আপনার কোডটি বিল্ড করতে টার্মিনালে <code className="bg-slate-200 px-2 py-0.5 rounded font-mono text-slate-800 font-bold">npm run build</code> কমান্ড চালান। এটি <code className="font-mono text-rose-600 font-bold">dist/</code> নামের একটি ফোল্ডার তৈরি করবে। এই ফোল্ডারের ভেতরে আপনার সাইটের সব অপ্টিমাইজড ফাইল থাকবে।
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-bold flex items-center justify-center">২</span>
                <h4 className="font-bold text-xs text-slate-900">cPanel File Manager-এ ফাইল আপলোড</h4>
              </div>
              <ul className="text-xs text-slate-600 pl-8 space-y-1 list-disc list-inside leading-relaxed">
                <li>আপনার cPanel-এ লগইন করে <strong>File Manager</strong>-এ যান।</li>
                <li><strong>public_html</strong> ফোল্ডারে প্রবেশ করুন।</li>
                <li>আপনার <code className="font-mono text-rose-600 font-bold">dist/</code> ফোল্ডারের ভেতরের সব ফাইল (index.html, assets ফোল্ডার ইত্যাদি) <strong>public_html</strong>-এ আপলোড ও এক্সট্রাক্ট (Extract) করুন।</li>
              </ul>
            </div>

            {/* Step 3 */}
            <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-bold flex items-center justify-center">৩</span>
                  <h4 className="font-bold text-xs text-slate-900">.htaccess ফাইল তৈরি করুন (রাউটিং ও রিফ্রেশ ফিক্স)</h4>
                </div>
                <button
                  onClick={() => copyToClipboard(htaccessCode, 'htaccess')}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === 'htaccess' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === 'htaccess' ? 'কপি হয়েছে!' : 'কোড কপি করুন'}</span>
                </button>
              </div>
              <p className="text-xs text-slate-600 pl-8 leading-relaxed">
                React SPA অ্যাপ্লিকেশনে পেজ রিফ্রেশ দিলে যাতে 404 Error বা Not Found না আসে, সেজন্য <code className="font-mono font-bold text-slate-800">public_html/.htaccess</code> ফাইলে নিচের কোডটি পেস্ট করুন:
              </p>
              
              <div className="pl-8">
                <pre className="bg-slate-900 text-emerald-400 p-4 rounded-xl text-[11px] font-mono overflow-x-auto leading-relaxed border border-slate-800">
                  {htaccessCode}
                </pre>
              </div>
            </div>

            {/* Step 4: Login */}
            <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <h4 className="font-bold text-xs text-emerald-900">অ্যাডমিন প্যানেলে সরাসরি প্রবেশ:</h4>
              </div>
              <p className="text-xs text-emerald-800 pl-7">
                ডোমেইন সেটআপ সম্পন্ন হলে যেকোনো ব্রাউজার থেকে <code className="font-mono font-bold bg-white px-2 py-0.5 rounded border border-emerald-300 text-emerald-950">https://{domainInput}/admin</code> লিখে আপনার সিক্রেট পিন/পাসওয়ার্ড দিয়ে প্রবেশ করুন।
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab: DNS Records */}
      {activeTab === 'dns' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
              <Globe className="w-5 h-5 text-rose-600" />
              সার্বজনীন ডিএনএস রেকর্ডস (Standard DNS Table)
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              যেকোনো ডোমেইন রেজিস্ট্রারে ব্যবহারের জন্য রেকর্ড তালিকা:
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <th className="p-3">Type</th>
                  <th className="p-3">Name / Host</th>
                  <th className="p-3">Value / Target IP</th>
                  <th className="p-3">TTL</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                <tr>
                  <td className="p-3 font-bold text-rose-600">A</td>
                  <td className="p-3 font-bold">@</td>
                  <td className="p-3 text-slate-800 font-semibold">{serverIpInput}</td>
                  <td className="p-3 text-slate-500">Auto / 3600</td>
                  <td className="p-3 text-right">
                    <button 
                      onClick={() => copyToClipboard(serverIpInput, 'dns-a-gen')}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded text-[11px] font-sans font-bold cursor-pointer"
                    >
                      {copiedId === 'dns-a-gen' ? 'কপি!' : 'কপি'}
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-blue-600">CNAME</td>
                  <td className="p-3 font-bold">www</td>
                  <td className="p-3 text-slate-800 font-semibold">{domainInput}</td>
                  <td className="p-3 text-slate-500">Auto / 3600</td>
                  <td className="p-3 text-right">
                    <button 
                      onClick={() => copyToClipboard(domainInput, 'dns-cname-gen')}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded text-[11px] font-sans font-bold cursor-pointer"
                    >
                      {copiedId === 'dns-cname-gen' ? 'কপি!' : 'কপি'}
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-amber-600">CNAME</td>
                  <td className="p-3 font-bold">admin</td>
                  <td className="p-3 text-slate-800 font-semibold">{domainInput}</td>
                  <td className="p-3 text-slate-500">Auto / 3600</td>
                  <td className="p-3 text-right">
                    <button 
                      onClick={() => copyToClipboard(domainInput, 'dns-admin-gen')}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded text-[11px] font-sans font-bold cursor-pointer"
                    >
                      {copiedId === 'dns-admin-gen' ? 'কপি!' : 'কপি'}
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: VPS / Nginx */}
      {activeTab === 'vps' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                <Server className="w-5 h-5 text-rose-600" />
                VPS / ক্লাউড সার্ভার (Ubuntu + Nginx) কনফিগারেশন
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                DigitalOcean, Linode, AWS, বা Hetzner VPS-এ হোস্ট করার জন্য Nginx কনফিগ ফাইল:
              </p>
            </div>
            <button
              onClick={() => copyToClipboard(nginxCode, 'nginx')}
              className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              {copiedId === 'nginx' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Nginx কনফিগ কপি</span>
            </button>
          </div>

          <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl text-[11px] font-mono overflow-x-auto leading-relaxed border border-slate-800">
            {nginxCode}
          </pre>
        </div>
      )}

      {/* Tab: Security */}
      {activeTab === 'security' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
              <Lock className="w-5 h-5 text-rose-600" />
              অ্যাডমিন সিকিউরিটি ও ব্যাকআপ পলিসি
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              লাইভ হোস্টিংয়ে অ্যাডমিন প্যানেল সুরক্ষিত রাখা এবং ডেটা ব্যাকআপের পরামর্শ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <ShieldCheck className="w-4 h-4 text-rose-600" />
                <span>মাস্টার পিন ও পাসওয়ার্ড সুরক্ষা</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                অ্যাডমিন প্যানেলে প্রবেশের জন্য সবসময় শক্তিশালী পিন এবং সুরক্ষিত ব্রাউজার ব্যবহার করুন।
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <HardDrive className="w-4 h-4 text-blue-600" />
                <span>অটোমেটিক লোকাল ও ক্লাউড স্টোরেজ</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                আপনার প্রোডাক্ট ক্যাটালগ, কাস্টমার অর্ডার এবং কুরিয়ার সেটিংস স্বয়ংক্রিয়ভাবে সংরক্ষিত থাকে।
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
