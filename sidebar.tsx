'use client';
import { useState } from 'react';
import { BookOpen, LayoutDashboard, Users, ClipboardCheck, GraduationCap, Wallet, Library, Settings, Menu, X, Globe, FileBarChart } from 'lucide-react';

const items = [
  { label: 'Overview', icon: LayoutDashboard }, { label: 'Students', icon: Users },
  { label: 'Attendance', icon: ClipboardCheck }, { label: 'Academics', icon: GraduationCap },
  { label: 'Fee records', icon: Wallet }, { label: 'Knowledge centre', icon: Library },
  { label: 'Reports', icon: FileBarChart }, { label: 'Public website', icon: Globe }
];
export function Sidebar() {
  const [active, setActive] = useState('Overview'); const [open, setOpen] = useState(false);
  return <>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X size={20}/> : <Menu size={20}/>}</button>
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark">اقرأ</div><div><strong>IQRA</strong><span>EDUCATION PLATFORM</span></div></div>
      <div className="institution"><span className="eyebrow">INSTITUTION</span><strong>Integrated Madrasa</strong><small>Academic workspace</small></div>
      <span className="eyebrow nav-label">WORKSPACE</span>
      <nav>{items.map(({label, icon: Icon}) => <button key={label} className={`nav-item ${active === label ? 'active' : ''}`} onClick={() => {setActive(label); setOpen(false);}}><Icon size={17}/><span>{label}</span>{label === 'Students' && <i>42</i>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="support-icon"><BookOpen size={18}/></div><strong>Learning with purpose</strong><p>Tradition, reason, knowledge and character.</p><button onClick={() => setActive('Settings')}><Settings size={16}/> Settings</button></div>
    </aside>
  </>;
}
