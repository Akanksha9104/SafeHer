import { useEffect, useMemo, useState } from "react";
import {
  Shield, LayoutDashboard, Users, MapPin, Clock, FileText, Settings,
  Bell, Menu, AlertTriangle, Phone, Heart, Navigation, CheckCircle,
  X, LogOut, Plus, Trash2, Pencil, LocateFixed, Siren, Activity,
  UserRound, LockKeyhole, Mail, ArrowRight, LoaderCircle
} from "lucide-react";
import { api } from "./api";

const navItems = [
  ["Dashboard", LayoutDashboard], ["Trusted Contacts", Users],
  ["Location Sharing", MapPin], ["Safety Timer", Clock],
  ["Incident Reports", FileText], ["Settings", Settings]
];

function App() {
  const [token, setToken] = useState(localStorage.getItem("safeher_token") || "");
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [page, setPage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [reports, setReports] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [contactForm, setContactForm] = useState({ name: "", relationship: "", phone: "", email: "" });
  const [editingContact, setEditingContact] = useState(null);
  const [reportForm, setReportForm] = useState({ title: "", description: "", category: "Other" });
  const [location, setLocation] = useState(null);
  const [locationMessage, setLocationMessage] = useState("");
  const [sosModal, setSosModal] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(15);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  const flash = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 4000);
  };

  const loadData = async (activeToken = token) => {
    const [c, r, a] = await Promise.all([
      api("/contacts", { token: activeToken }),
      api("/reports", { token: activeToken }),
      api("/alerts", { token: activeToken })
    ]);
    setContacts(c); setReports(r); setAlerts(a);
  };

  useEffect(() => {
    if (!token) return;
    api("/auth/me", { token })
      .then(async (data) => { setUser(data.user); await loadData(token); })
      .catch(() => { localStorage.removeItem("safeher_token"); setToken(""); setUser(null); });
  }, [token]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSeconds((s) => {
        if (s === 0) {
          setTimerMinutes((m) => {
            if (m === 0) { setTimerRunning(false); flash("Safety timer finished. This demo does not notify contacts."); return 0; }
            return m - 1;
          });
          return 59;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const formattedTimer = `${String(timerMinutes).padStart(2, "0")}:${String(timerSeconds).padStart(2, "0")}`;

  async function submitAuth(e) {
    e.preventDefault(); setBusy(true);
    try {
      const endpoint = authMode === "login" ? "/auth/login" : "/auth/register";
      const data = await api(endpoint, { method: "POST", body: JSON.stringify(authForm) });
      localStorage.setItem("safeher_token", data.token);
      setUser(data.user); setToken(data.token);
      flash(`Welcome${data.user.name ? `, ${data.user.name}` : ""}!`);
    } catch (err) { flash(err.message); }
    finally { setBusy(false); }
  }

  function logout() {
    localStorage.removeItem("safeher_token"); setToken(""); setUser(null);
    setContacts([]); setReports([]); setAlerts([]); setPage("Dashboard");
  }

  async function saveContact(e) {
    e.preventDefault(); setBusy(true);
    try {
      const method = editingContact ? "PUT" : "POST";
      const path = editingContact ? `/contacts/${editingContact}` : "/contacts";
      await api(path, { token, method, body: JSON.stringify(contactForm) });
      setContactForm({ name: "", relationship: "", phone: "", email: "" });
      setEditingContact(null); await loadData(); flash("Trusted contact saved.");
    } catch (err) { flash(err.message); }
    finally { setBusy(false); }
  }

  async function deleteContact(id) {
    if (!window.confirm("Delete this trusted contact?")) return;
    try { await api(`/contacts/${id}`, { token, method: "DELETE" }); await loadData(); flash("Contact deleted."); }
    catch (err) { flash(err.message); }
  }

  async function submitReport(e) {
    e.preventDefault(); setBusy(true);
    try {
      await api("/reports", { token, method: "POST", body: JSON.stringify({ ...reportForm, location }) });
      setReportForm({ title: "", description: "", category: "Other" });
      await loadData(); flash("Incident report saved.");
    } catch (err) { flash(err.message); }
    finally { setBusy(false); }
  }

  function getLocation() {
    if (!navigator.geolocation) { setLocationMessage("Geolocation is not supported by this browser."); return; }
    setLocationMessage("Requesting location permission…");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const next = { latitude: position.coords.latitude, longitude: position.coords.longitude };
        setLocation(next);
        setLocationMessage("Location captured in this browser session. It has not been shared.");
      },
      (error) => setLocationMessage(error.message || "Location permission was not granted."),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  async function triggerSOS() {
    setBusy(true);
    try {
      const data = await api("/alerts/sos-demo", {
        token, method: "POST", body: JSON.stringify({ location })
      });
      await loadData(); setSosModal(false); flash(data.message);
    } catch (err) { flash(err.message); }
    finally { setBusy(false); }
  }

  if (!token || !user) {
    return <AuthScreen mode={authMode} setMode={setAuthMode} form={authForm}
      setForm={setAuthForm} onSubmit={submitAuth} busy={busy} notice={notice} />;
  }

  return (
    <div className="min-h-screen bg-[#f8f6fc] md:flex">
      <aside className={`${menuOpen ? "flex" : "hidden"} md:flex fixed md:sticky top-0 z-30 h-screen w-72 shrink-0 flex-col border-r border-purple-100 bg-white p-6`}>
        <div className="mb-10 flex items-center gap-3">
          <div className="rounded-2xl bg-purple-600 p-3 text-white"><Shield size={25}/></div>
          <div><h1 className="text-2xl font-black text-slate-900">SafeHer</h1><p className="text-xs text-slate-500">Your Safety, Your Power</p></div>
          <button className="ml-auto md:hidden" onClick={() => setMenuOpen(false)}><X/></button>
        </div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-slate-400">Workspace</p>
        <nav className="space-y-2">
          {navItems.map(([label, Icon]) => <button key={label} onClick={() => {setPage(label);setMenuOpen(false);}}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${page === label ? "bg-purple-100 text-purple-800" : "text-slate-500 hover:bg-slate-50"}`}>
            <Icon size={19}/>{label}
          </button>)}
        </nav>
        <div className="mt-auto rounded-2xl bg-purple-50 p-4">
          <Heart className="mb-2 text-purple-700"/>
          <p className="font-bold text-purple-900">Stay connected</p>
          <p className="mt-1 text-xs leading-5 text-slate-600">Keep your trusted contacts current. SafeHer is a support tool, not a replacement for emergency services.</p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-9">
        <header className="mb-7 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button className="rounded-xl bg-white p-2 md:hidden" onClick={() => setMenuOpen(true)}><Menu/></button>
            <div><h2 className="text-2xl font-black text-slate-900">{page === "Dashboard" ? `Welcome back, ${user.name.split(" ")[0]}!` : page}</h2><p className="mt-1 text-sm text-slate-500">Your personal safety workspace</p></div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-purple-100 bg-white px-3 py-2">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-purple-100 font-bold text-purple-700">{user.name[0]?.toUpperCase()}</div>
            <span className="hidden text-sm font-semibold sm:block">{user.name}</span>
            <button title="Log out" onClick={logout} className="ml-2 text-slate-500 hover:text-red-600"><LogOut size={18}/></button>
          </div>
        </header>

        {notice && <div className="mb-5 rounded-xl border border-purple-200 bg-white px-4 py-3 text-sm text-purple-800 shadow-sm">{notice}</div>}

        {page === "Dashboard" && <Dashboard user={user} contacts={contacts} reports={reports} alerts={alerts}
          timer={formattedTimer} timerRunning={timerRunning} setTimerRunning={setTimerRunning}
          resetTimer={() => {setTimerRunning(false);setTimerMinutes(15);setTimerSeconds(0);}}
          startTimer={() => {setTimerMinutes(15);setTimerSeconds(0);setTimerRunning(true);}}
          onSOS={() => setSosModal(true)} onNavigate={setPage} location={location}
          getLocation={getLocation} locationMessage={locationMessage} />}
        {page === "Trusted Contacts" && <section className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
          <Panel title={editingContact ? "Edit trusted contact" : "Add trusted contact"} subtitle="People you may want to contact in an emergency">
            <form onSubmit={saveContact} className="space-y-3">
              <Field label="Full name" value={contactForm.name} onChange={v=>setContactForm({...contactForm,name:v})} required placeholder="e.g. Priya Sharma"/>
              <Field label="Relationship" value={contactForm.relationship} onChange={v=>setContactForm({...contactForm,relationship:v})} placeholder="e.g. Sister"/>
              <Field label="Phone number" value={contactForm.phone} onChange={v=>setContactForm({...contactForm,phone:v})} required placeholder="+91…"/>
              <Field label="Email (optional)" type="email" value={contactForm.email} onChange={v=>setContactForm({...contactForm,email:v})} placeholder="name@example.com"/>
              <div className="flex gap-2"><button className="primary-btn" disabled={busy}>{busy ? "Saving…" : editingContact ? "Update contact" : "Add contact"}</button>
                {editingContact && <button type="button" className="secondary-btn" onClick={()=>{setEditingContact(null);setContactForm({name:"",relationship:"",phone:"",email:""});}}>Cancel</button>}</div>
            </form>
          </Panel>
          <Panel title={`Your trusted circle (${contacts.length})`} subtitle="Only your account can access these contacts">
            {contacts.length ? <div className="space-y-3">{contacts.map(c=><div key={c._id} className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 p-4">
              <Avatar name={c.name}/><div className="min-w-0 flex-1"><p className="font-bold">{c.name}</p><p className="text-xs text-slate-500">{c.relationship || "Trusted contact"} · {c.phone}</p>{c.email && <p className="text-xs text-slate-400">{c.email}</p>}</div>
              <button className="icon-btn" title="Edit" onClick={()=>{setEditingContact(c._id);setContactForm({name:c.name,relationship:c.relationship,phone:c.phone,email:c.email});}}><Pencil size={17}/></button>
              <button className="icon-btn text-red-500" title="Delete" onClick={()=>deleteContact(c._id)}><Trash2 size={17}/></button>
            </div>)}</div> : <Empty icon={Users} text="No trusted contacts yet. Add someone you trust."/>}
          </Panel>
        </section>}
        {page === "Location Sharing" && <Panel title="Location sharing" subtitle="Capture your current location with browser permission">
          <div className="rounded-2xl bg-purple-50 p-6"><LocateFixed className="mb-3 text-purple-700" size={30}/><h3 className="text-lg font-bold">Your current location</h3>
            <p className="mt-1 text-sm text-slate-600">SafeHer only reads your location after you press the button and grant browser permission.</p>
            <button className="primary-btn mt-5" onClick={getLocation}>Get my location</button>
            {location && <div className="mt-4 break-all rounded-xl bg-white p-3 text-sm">Latitude: {location.latitude}<br/>Longitude: {location.longitude}<br/><a className="text-purple-700 underline" target="_blank" rel="noreferrer" href={`https://www.google.com/maps?q=${location.latitude},${location.longitude}`}>Open in Maps</a></div>}
            {locationMessage && <p className="mt-3 text-sm text-slate-600">{locationMessage}</p>}
          </div>
          <p className="mt-4 text-xs text-slate-500">This MVP does not continuously track or broadcast your location. Do not treat this page as a live emergency location-sharing service.</p>
        </Panel>}
        {page === "Safety Timer" && <Panel title="Safety timer" subtitle="A local countdown for your journey or check-in reminder">
          <div className="max-w-xl rounded-2xl bg-purple-50 p-8 text-center"><Clock className="mx-auto mb-4 text-purple-700" size={36}/><p className="text-6xl font-black tracking-wider text-slate-900">{formattedTimer}</p><p className="my-3 text-sm text-slate-500">{timerRunning ? "Timer running in this browser" : "Timer paused"}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2"><button className="primary-btn" onClick={()=>setTimerRunning(!timerRunning)}>{timerRunning ? "Pause" : "Start 15 minutes"}</button><button className="secondary-btn" onClick={()=>{setTimerRunning(false);setTimerMinutes(15);setTimerSeconds(0);}}>Reset</button></div>
          </div><p className="mt-4 text-xs text-slate-500">This timer runs only while this page is open. It does not send notifications when it ends.</p>
        </Panel>}
        {page === "Incident Reports" && <section className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
          <Panel title="Submit an incident report" subtitle="Record a safety concern for your own reference">
            <form onSubmit={submitReport} className="space-y-3">
              <Field label="Report title" value={reportForm.title} onChange={v=>setReportForm({...reportForm,title:v})} required placeholder="Brief title"/>
              <label className="field-label">Category<select className="field-input" value={reportForm.category} onChange={e=>setReportForm({...reportForm,category:e.target.value})}><option>Harassment</option><option>Unsafe area</option><option>Transport</option><option>Other</option></select></label>
              <label className="field-label">Description<textarea className="field-input min-h-28" required value={reportForm.description} onChange={e=>setReportForm({...reportForm,description:e.target.value})} placeholder="Describe what happened…"/></label>
              <button className="primary-btn" disabled={busy}>Save report</button>
            </form>
          </Panel>
          <Panel title="Your reports" subtitle="Private reports associated with your account">
            {reports.length ? <div className="space-y-3">{reports.map(r=><div key={r._id} className="rounded-xl border border-slate-100 p-4"><div className="flex flex-wrap justify-between gap-2"><p className="font-bold">{r.title}</p><span className="rounded-full bg-purple-50 px-3 py-1 text-xs text-purple-700">{r.status}</span></div><p className="mt-1 text-xs text-slate-400">{r.category} · {new Date(r.createdAt).toLocaleString()}</p><p className="mt-2 text-sm text-slate-600">{r.description}</p></div>)}</div> : <Empty icon={FileText} text="No incident reports yet."/>}
          </Panel>
        </section>}
        {page === "Settings" && <Panel title="Account settings" subtitle="Your SafeHer account">
          <div className="flex items-center gap-3 rounded-xl bg-purple-50 p-4"><Avatar name={user.name}/><div><p className="font-bold">{user.name}</p><p className="text-sm text-slate-500">{user.email}</p></div></div>
          <button className="secondary-btn mt-5" onClick={logout}><LogOut size={16}/> Log out</button>
        </Panel>}
        <footer className="mt-8 text-center text-xs text-slate-400">SafeHer · Demo MVP · Not a replacement for emergency services</footer>
      </main>

      {sosModal && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4">
        <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-red-50 text-red-600"><AlertTriangle size={28}/></div>
          <h3 className="mt-4 text-center text-xl font-black">SOS demo</h3>
          <p className="mt-2 text-center text-sm leading-6 text-slate-500">This will save a demo alert in your SafeHer account only. It will NOT call emergency services or notify your contacts.</p>
          {location && <p className="mt-3 text-center text-xs text-slate-400">A location coordinate is available to attach to this demo record.</p>}
          <button className="mt-6 w-full rounded-xl bg-red-600 px-5 py-3 font-bold text-white hover:bg-red-700 disabled:opacity-50" disabled={busy} onClick={triggerSOS}>{busy ? "Recording…" : "Record demo SOS"}</button>
          <button className="mt-2 w-full rounded-xl px-5 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-50" onClick={()=>setSosModal(false)}>Cancel</button>
        </div>
      </div>}
    </div>
  );
}

function Dashboard({user,contacts,reports,alerts,timer,timerRunning,setTimerRunning,resetTimer,startTimer,onSOS,onNavigate,location,getLocation,locationMessage}) {
  return <>
    <div className="mb-6 flex items-center gap-3 rounded-2xl border border-green-100 bg-green-50 px-5 py-4 text-sm text-green-800"><CheckCircle size={20}/><span className="font-semibold">Your SafeHer workspace is ready</span><span className="ml-auto rounded-full bg-green-100 px-3 py-1 text-xs">Demo mode</span></div>
    <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-800 via-purple-600 to-fuchsia-500 p-7 text-white shadow-lg shadow-purple-200">
        <div className="relative z-10 max-w-sm"><p className="text-sm text-purple-100">Emergency assistance</p><h3 className="mt-2 text-3xl font-black">Need help?</h3><p className="mt-2 text-sm leading-6 text-purple-100">Open the SOS demo workflow. No real alert will be sent.</p>
          <button onClick={onSOS} className="mt-7 flex h-32 w-32 flex-col items-center justify-center rounded-full border-[9px] border-white/30 bg-white text-red-600 shadow-xl transition hover:scale-105"><Siren size={30}/><span className="mt-1 text-2xl font-black">SOS</span><span className="text-[9px] font-bold tracking-widest">DEMO</span></button>
        </div>
        <Shield className="absolute -bottom-8 -right-5 h-64 w-64 text-white/10"/>
        <p className="relative z-10 mt-5 text-xs text-purple-100">Demo only · Not connected to emergency services</p>
      </div>
      <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between"><div><p className="text-sm font-semibold text-purple-600">Personal safety</p><h3 className="text-2xl font-black">Safety timer</h3></div><div className="rounded-xl bg-purple-50 p-3 text-purple-700"><Clock/></div></div>
        <div className="my-8 text-center"><p className="text-5xl font-black tracking-wider">{timer}</p><p className="mt-2 text-xs text-slate-400">{timerRunning ? "Countdown running" : "15-minute timer"}</p></div>
        <div className="flex gap-2"><button className="primary-btn flex-1" onClick={()=>setTimerRunning(!timerRunning)}>{timerRunning ? "Pause" : "Start"}</button><button className="secondary-btn" onClick={resetTimer}>Reset</button></div>
        <p className="mt-3 text-xs text-slate-400">Timer is local to this open browser page.</p>
      </div>
    </div>
    <section className="mt-8"><h3 className="mb-4 text-xl font-black">Quick actions</h3><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <Quick icon={LocateFixed} title="Get location" desc="Capture current coordinates" color="blue" onClick={getLocation}/>
      <Quick icon={Users} title="Trusted contacts" desc="Manage your emergency circle" color="purple" onClick={()=>onNavigate("Trusted Contacts")}/>
      <Quick icon={Navigation} title="Location sharing" desc="View location controls" color="green" onClick={()=>onNavigate("Location Sharing")}/>
      <Quick icon={FileText} title="Incident report" desc="Record a safety concern" color="orange" onClick={()=>onNavigate("Incident Reports")}/>
    </div>{locationMessage && <p className="mt-3 rounded-xl bg-white p-3 text-xs text-slate-500">{locationMessage}</p>}{location && <p className="mt-2 break-all text-xs text-slate-500">Captured: {location.latitude}, {location.longitude}</p>}</section>
    <div className="mt-8 grid gap-5 xl:grid-cols-2">
      <Panel title={`Trusted contacts (${contacts.length})`} subtitle="Your emergency circle"><button className="mb-4 text-sm font-bold text-purple-700" onClick={()=>onNavigate("Trusted Contacts")}>Manage contacts <ArrowRight className="inline" size={15}/></button>{contacts.length ? contacts.slice(0,4).map(c=><div key={c._id} className="mb-2 flex items-center gap-3 rounded-xl bg-slate-50 p-3"><Avatar name={c.name}/><div className="flex-1"><p className="text-sm font-bold">{c.name}</p><p className="text-xs text-slate-500">{c.relationship || "Trusted contact"} · {c.phone}</p></div><Phone size={16} className="text-slate-400"/></div>) : <Empty icon={Users} text="Add your first trusted contact."/>}</Panel>
      <Panel title="Recent activity" subtitle="Latest activity in your account"><ActivityRow icon={CheckCircle} title="Dashboard loaded" detail="Your account is ready" time="Now"/><ActivityRow icon={Users} title="Trusted contacts" detail={`${contacts.length} saved contacts`} time="Current"/><ActivityRow icon={FileText} title="Incident reports" detail={`${reports.length} reports saved`} time="Current"/><ActivityRow icon={AlertTriangle} title="SOS demo records" detail={`${alerts.length} demo events recorded`} time="Current"/></Panel>
    </div>
  </>;
}

function AuthScreen({mode,setMode,form,setForm,onSubmit,busy,notice}) {
  return <div className="grid min-h-screen lg:grid-cols-2">
    <div className="hidden flex-col justify-between bg-gradient-to-br from-purple-900 via-purple-700 to-fuchsia-500 p-12 text-white lg:flex"><div className="flex items-center gap-3"><div className="rounded-2xl bg-white/15 p-3"><Shield size={28}/></div><div><h1 className="text-2xl font-black">SafeHer</h1><p className="text-xs text-purple-100">Your Safety, Your Power</p></div></div><div className="max-w-lg"><p className="mb-4 text-sm font-bold uppercase tracking-[.2em] text-purple-200">A little more prepared</p><h2 className="text-5xl font-black leading-tight">Your safety deserves a space of its own.</h2><p className="mt-5 text-lg leading-8 text-purple-100">Keep trusted contacts and personal safety information organized in one place.</p></div><p className="text-xs text-purple-200">SafeHer is a support tool, not a replacement for emergency services.</p></div>
    <div className="flex items-center justify-center p-5 sm:p-10"><div className="w-full max-w-md"><div className="mb-8 flex items-center gap-3 lg:hidden"><div className="rounded-xl bg-purple-600 p-3 text-white"><Shield/></div><div><h1 className="text-2xl font-black">SafeHer</h1><p className="text-xs text-slate-500">Your Safety, Your Power</p></div></div>
      <p className="text-sm font-bold text-purple-700">{mode === "login" ? "WELCOME BACK" : "GET STARTED"}</p><h2 className="mt-2 text-3xl font-black">{mode === "login" ? "Sign in to SafeHer" : "Create your account"}</h2><p className="mt-2 text-sm text-slate-500">Your personal safety workspace.</p>
      {notice && <p className="mt-4 rounded-xl bg-purple-50 p-3 text-sm text-purple-800">{notice}</p>}
      <form onSubmit={onSubmit} className="mt-7 space-y-4">
        {mode === "register" && <Field label="Full name" value={form.name} onChange={v=>setForm({...form,name:v})} required placeholder="Your name"/>}
        <Field label="Email address" type="email" value={form.email} onChange={v=>setForm({...form,email:v})} required placeholder="you@example.com"/>
        {mode === "register" && <Field label="Phone number (optional)" value={form.phone} onChange={v=>setForm({...form,phone:v})} placeholder="+91…"/>}
        <Field label="Password (minimum 8 characters)" type="password" value={form.password} onChange={v=>setForm({...form,password:v})} required placeholder="••••••••"/>
        <button disabled={busy} className="primary-btn w-full justify-center py-3">{busy ? <LoaderCircle className="animate-spin" size={18}/> : null}{mode === "login" ? "Sign in" : "Create account"}</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">{mode === "login" ? "New to SafeHer?" : "Already have an account?"} <button className="font-bold text-purple-700" onClick={()=>setMode(mode === "login" ? "register" : "login")}>{mode === "login" ? "Create account" : "Sign in"}</button></p>
    </div></div>
  </div>;
}

function Field({label,value,onChange,type="text",required=false,placeholder=""}) {
  return <label className="field-label">{label}<input className="field-input" type={type} value={value} required={required} placeholder={placeholder} onChange={e=>onChange(e.target.value)}/></label>;
}
function Panel({title,subtitle,children}) {
  return <section className="rounded-3xl border border-purple-100 bg-white p-5 shadow-sm sm:p-6"><div className="mb-5"><h3 className="text-lg font-black">{title}</h3>{subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}</div>{children}</section>;
}
function Avatar({name}) { return <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-purple-100 font-black text-purple-700">{name?.[0]?.toUpperCase() || "?"}</div>; }
function Empty({icon:Icon,text}) { return <div className="rounded-xl bg-slate-50 p-7 text-center text-sm text-slate-500"><Icon className="mx-auto mb-2 text-purple-400" size={25}/>{text}</div>; }
function Quick({icon:Icon,title,desc,color,onClick}) {
  const colors = {blue:"bg-blue-50 text-blue-700",purple:"bg-purple-50 text-purple-700",green:"bg-green-50 text-green-700",orange:"bg-orange-50 text-orange-700"};
  return <button onClick={onClick} className="rounded-2xl border border-slate-100 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md"><span className={`inline-flex rounded-xl p-3 ${colors[color]}`}><Icon size={22}/></span><p className="mt-3 font-bold">{title}</p><p className="mt-1 text-xs text-slate-500">{desc}</p></button>;
}
function ActivityRow({icon:Icon,title,detail,time}) { return <div className="flex items-center gap-3 border-b border-slate-100 py-3 last:border-0"><span className="rounded-xl bg-purple-50 p-2 text-purple-700"><Icon size={18}/></span><div className="min-w-0 flex-1"><p className="text-sm font-bold">{title}</p><p className="text-xs text-slate-500">{detail}</p></div><span className="text-xs text-slate-400">{time}</span></div>; }

export default App;
