import React, { useState, useEffect } from 'react';
import { 
  Users, Shield, Plus, Trash2, Edit2, ShieldAlert, Key, Save, Check, RotateCcw, Info 
} from 'lucide-react';
import { 
  getEmployees, saveEmployee, removeEmployee,
  getRoles, saveRole, removeRole
} from '../../firebaseService';

interface StaffManagerProps {
  subPage: 'employees-list' | 'employees-add' | 'employees-edit' | 'employees-remove' | 'roles-create' | 'roles-assign' | 'roles-remove';
}

export const StaffManager: React.FC<StaffManagerProps> = ({ subPage }) => {
  // Banner State
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  const showBanner = (msg: string) => {
    setSuccessBanner(msg);
    setTimeout(() => {
      setSuccessBanner(null);
    }, 5000);
  };

  // 1. Employees state loading/saving
  const [employees, setEmployees] = useState<any[]>(() => {
    const saved = localStorage.getItem('vogue_employees_list');
    return saved ? JSON.parse(saved) : [
      { id: 'emp-101', name: 'Tanvir Rahman', email: 'tanvir@vogue.bd', phone: '01711223344', role: 'Store Manager', joined: '2025-01-10', baseSalary: 45000, status: 'Active' },
      { id: 'emp-102', name: 'Nabila Islam', email: 'nabila@vogue.bd', phone: '01855667788', role: 'Fabric Designer', joined: '2025-03-22', baseSalary: 38000, status: 'Active' },
      { id: 'emp-103', name: 'Zahid Hasan', email: 'zahid@vogue.bd', phone: '01912345678', role: 'Customer Success', joined: '2025-05-15', baseSalary: 28000, status: 'Active' }
    ];
  });

  // 2. Roles state loading/saving
  const [roles, setRoles] = useState<any[]>(() => {
    const saved = localStorage.getItem('vogue_roles_list');
    return saved ? JSON.parse(saved) : [
      { id: 'role-1', name: 'Root Owner', key: 'ADMIN_FULL', permissions: ['FULL_ACCESS', 'PRODUCTS_WRITE', 'DAILY_SALES'], scope: 'Global' },
      { id: 'role-2', name: 'Store Moderator', key: 'MODERATOR_STATUS', permissions: ['PRODUCTS_WRITE', 'DAILY_SALES'], scope: 'Catalog' }
    ];
  });

  // Hot-sync live employees & roles from Firebase database on mounting and switching views
  useEffect(() => {
    async function loadFirebaseStaffData() {
      try {
        const dbEmps = await getEmployees();
        setEmployees(dbEmps);
        localStorage.setItem('vogue_employees_list', JSON.stringify(dbEmps));

        const dbRoles = await getRoles();
        setRoles(dbRoles);
        localStorage.setItem('vogue_roles_list', JSON.stringify(dbRoles));
      } catch (err) {
        console.error('Error hot-syncing staff details from Firebase:', err);
      }
    }
    loadFirebaseStaffData();
  }, [subPage]);

  // Keep local storage fresh
  useEffect(() => {
    localStorage.setItem('vogue_employees_list', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('vogue_roles_list', JSON.stringify(roles));
  }, [roles]);

  // Form states
  const [empName, setEmpName] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [empPhone, setEmpPhone] = useState('');
  const [empRole, setEmpRole] = useState('Store Manager');
  const [empSalary, setEmpSalary] = useState(25000);
  const [empStatus, setEmpStatus] = useState<'Active' | 'On Leave'>('Active');
  
  // Selection state for editing staff
  const [selectedEmpToEdit, setSelectedEmpToEdit] = useState<any | null>(null);

  // Role Form states
  const [roleName, setRoleName] = useState('');
  const [roleScope, setRoleScope] = useState('Catalog');
  const [rolePrefs, setRolePrefs] = useState<string[]>(['PRODUCTS_WRITE']);

  const handleCheckboxToggle = (perm: string) => {
    if (rolePrefs.includes(perm)) {
      setRolePrefs(rolePrefs.filter(p => p !== perm));
    } else {
      setRolePrefs([...rolePrefs, perm]);
    }
  };

  const handleAddEmployeeSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!empName || !empEmail || !empPhone) {
      alert('Required employee fields cannot be left empty.');
      return;
    }

    const newEmp = {
      id: `emp-${Math.floor(100 + Math.random() * 900)}`,
      name: empName,
      email: empEmail,
      phone: empPhone,
      role: empRole,
      joined: new Date().toISOString().split('T')[0],
      baseSalary: Number(empSalary),
      status: empStatus
    };

    const updated = [...employees, newEmp];
    setEmployees(updated);
    localStorage.setItem('vogue_employees_list', JSON.stringify(updated));
    await saveEmployee(newEmp);

    // Clear Form Fields
    setEmpName('');
    setEmpEmail('');
    setEmpPhone('');
    showBanner('Employee Added Successfully');
  };

  const handleEditSelect = (emp: any) => {
    setSelectedEmpToEdit(emp);
    setEmpName(emp.name);
    setEmpEmail(emp.email);
    setEmpPhone(emp.phone);
    setEmpRole(emp.role);
    setEmpSalary(emp.baseSalary);
    setEmpStatus(emp.status);
    showBanner(`Loaded records for ${emp.name}. Ready to adjust.`);
  };

  const handleEditSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!selectedEmpToEdit || !empName) return;

    const updated = employees.map(emp => emp.id === selectedEmpToEdit.id ? {
      ...emp,
      name: empName,
      email: empEmail,
      phone: empPhone,
      role: empRole,
      baseSalary: Number(empSalary),
      status: empStatus
    } : emp);

    setEmployees(updated);
    localStorage.setItem('vogue_employees_list', JSON.stringify(updated));
    
    const targetEmp = updated.find(emp => emp.id === selectedEmpToEdit.id);
    if (targetEmp) {
      await saveEmployee(targetEmp);
    }
    
    setSelectedEmpToEdit(null);

    // Clear Form Fields
    setEmpName('');
    setEmpEmail('');
    setEmpPhone('');
    showBanner('Employee Updated Successfully');
  };

  const handleDeleteEmployee = async (id: string) => {
    const fresh = employees.filter(emp => emp.id !== id);
    setEmployees(fresh);
    localStorage.setItem('vogue_employees_list', JSON.stringify(fresh));
    await removeEmployee(id);
    showBanner('Employee Removed Successfully');
  };

  const handleCreateRoleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!roleName) return;

    const newRole = {
      id: `role-${Date.now()}`,
      name: roleName,
      key: roleName.toUpperCase().replace(/\s+/g, '_'),
      permissions: rolePrefs,
      scope: roleScope
    };

    const updated = [...roles, newRole];
    setRoles(updated);
    localStorage.setItem('vogue_roles_list', JSON.stringify(updated));
    await saveRole(newRole);
    setRoleName('');
    showBanner('Access Role Configured and Saved Successfully');
  };

  // --- Unified Form Controls on Save, Update, Confirm, Reset ---

  const handleSaveAction = async () => {
    if (subPage === 'employees-add') {
      handleAddEmployeeSubmit();
    } else if (subPage === 'employees-edit') {
      handleEditSubmit();
    } else if (subPage === 'roles-create') {
      handleCreateRoleSubmit();
    } else {
      localStorage.setItem('vogue_employees_list', JSON.stringify(employees));
      localStorage.setItem('vogue_roles_list', JSON.stringify(roles));
      // Save all active employees & roles to Firebase
      for (const emp of employees) {
        await saveEmployee(emp);
      }
      for (const r of roles) {
        await saveRole(r);
      }
      showBanner('Settings Saved Successfully');
    }
  };

  const handleUpdateAction = () => {
    showBanner('Review active temporary values. Save to locking state.');
  };

  const handleConfirmAction = () => {
    handleSaveAction();
  };

  const handleResetAction = () => {
    // Reverts inputs to initial or standard seeds
    setEmpName('');
    setEmpEmail('');
    setEmpPhone('');
    setEmpRole('Store Manager');
    setEmpSalary(25000);
    setEmpStatus('Active');
    setSelectedEmpToEdit(null);
    setRoleName('');
    setRoleScope('Catalog');
    setRolePrefs(['PRODUCTS_WRITE']);
    showBanner('Active workspace form variables reset completed.');
  };

  return (
    <div className="space-y-6 animate-fade-in text-left">
      
      {/* Visual Success Alert Toast */}
      {successBanner && (
        <div className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 p-4 rounded-xl text-xs font-bold font-mono flex items-center justify-between" id="staff-success-alert-banner">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
            <span>✨ {successBanner}</span>
          </div>
          <button 
            onClick={() => setSuccessBanner(null)} 
            className="text-zinc-500 hover:text-white uppercase text-[9px] font-mono tracking-widest cursor-pointer"
          >
            DISMISS
          </button>
        </div>
      )}

      <div className="flex justify-between items-center border-b border-zinc-900 pb-3" id="staff-manager-header">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight">
            {subPage === 'employees-list' && '👨‍💼 Active Staff Directory'}
            {subPage === 'employees-add' && '➕ Onboard Corporate Staff'}
            {subPage === 'employees-edit' && '✏️ Adjust Employee Records'}
            {subPage === 'employees-remove' && '🗑️ Discharge Portal Access'}
            {subPage === 'roles-create' && '🔐 Create Access Permissions Roles'}
            {subPage === 'roles-assign' && '👑 Map Employee Security Certificates'}
            {subPage === 'roles-remove' && '❌ Revoke Security Certificates'}
          </h2>
          <p className="text-[10px] text-zinc-550 uppercase tracking-widest font-mono mt-0.5">
            {subPage.startsWith('employees') ? 'Human resources records for Dhaka corporate floor' : 'Security rules and credential authorities definitions'}
          </p>
        </div>
      </div>

      {/* 1. Employee List */}
      {subPage === 'employees-list' && (
        <div className="bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden shadow-lg" id="employees-list-container">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-black/80 font-mono text-zinc-500 text-[10px] border-b border-zinc-900 uppercase">
                  <th className="p-4">Employee Details</th>
                  <th className="p-4">Assigned Role</th>
                  <th className="p-4">Joined Date</th>
                  <th className="p-4">Base Salary</th>
                  <th className="p-4">Operations Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900 font-sans">
                {employees.map(emp => (
                  <tr key={emp.id} className="hover:bg-zinc-900/30 transition">
                    <td className="p-4">
                      <div className="text-left">
                        <span className="font-extrabold text-white block text-xs">{emp.name}</span>
                        <span className="text-[10px] text-zinc-500 font-mono">{emp.phone} | {emp.email}</span>
                      </div>
                    </td>
                    <td className="p-4 font-bold text-[#D4AF37] font-mono uppercase text-[11px]">{emp.role}</td>
                    <td className="p-4 font-mono text-zinc-400">{emp.joined}</td>
                    <td className="p-4 font-mono text-zinc-200">৳{emp.baseSalary.toLocaleString()}/mo</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase font-mono ${
                        emp.status === 'Active' 
                          ? 'bg-green-500/15 text-green-500' 
                          : 'bg-amber-500/15 text-amber-500'
                      }`}>
                        {emp.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. Onboard Staff */}
      {subPage === 'employees-add' && (
        <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-xl shadow-lg max-w-xl animate-fade-in" id="add-employee-form-box">
          <form onSubmit={handleAddEmployeeSubmit} className="space-y-4 text-xs font-sans">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Full Legal Name *</label>
                <input 
                  type="text"
                  placeholder="e.g. Shakib Al Hasan"
                  className="w-full bg-black border border-zinc-800 p-2.5 rounded text-white focus:outline-none focus:border-[#D4AF37]"
                  value={empName}
                  onChange={(e) => setEmpName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Official Email Channel *</label>
                <input 
                  type="email"
                  placeholder="shakib@vogue.bd"
                  className="w-full bg-black border border-zinc-800 p-2.5 rounded text-white focus:outline-none focus:border-[#D4AF37]"
                  value={empEmail}
                  onChange={(e) => setEmpEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Mobile Hotline *</label>
                <input 
                  type="text"
                  placeholder="017xxxxxxxx"
                  className="w-full bg-black border border-zinc-800 p-2 rounded text-white font-mono"
                  value={empPhone}
                  onChange={(e) => setEmpPhone(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Assigned Designation *</label>
                <select
                  className="w-full bg-black border border-zinc-800 p-2 rounded text-white cursor-pointer"
                  value={empRole}
                  onChange={(e) => setEmpRole(e.target.value)}
                >
                  <option value="Store Manager">Store Manager</option>
                  <option value="Fabric Designer">Fabric Designer</option>
                  <option value="Customer Success">Customer Success</option>
                  <option value="Logistics Handler">Logistics Handler</option>
                  <option value="Tailor Moderator">Tailor Moderator</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Salary Tier (BDT/mo) *</label>
                <input 
                  type="number"
                  className="w-full bg-black border border-zinc-800 p-2 rounded text-white font-mono"
                  value={empSalary}
                  onChange={(e) => setEmpSalary(Number(e.target.value))}
                  required
                />
              </div>
            </div>
          </form>
        </div>
      )}

      {/* 3. Edit Employee */}
      {subPage === 'employees-edit' && (
        <div className="space-y-4" id="edit-employees-select font-sans">
          {!selectedEmpToEdit ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-4">
              {employees.map(emp => (
                <div 
                  key={emp.id}
                  onClick={() => handleEditSelect(emp)}
                  className="p-4 bg-[#111111] hover:bg-zinc-950 border border-zinc-900 hover:border-[#D4AF37]/50 rounded-lg cursor-pointer transition flex justify-between items-center text-xs"
                >
                  <div className="text-left font-sans">
                    <span className="font-extrabold text-[#D4AF37] block text-xs">{emp.name}</span>
                    <span className="text-[10px] text-zinc-400 block font-mono">{emp.role} | {emp.phone}</span>
                  </div>
                  <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider font-extrabold">Modify</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-xl max-w-xl relative text-xs" id="edit-emp-opened">
              <button onClick={() => setSelectedEmpToEdit(null)} className="absolute top-4 right-4 text-zinc-500 hover:text-white bg-black px-2 py-1 select-none text-[10px] uppercase font-mono rounded cursor-pointer">
                Close
              </button>
              <form onSubmit={handleEditSubmit} className="space-y-4 font-sans">
                <div className="text-left">
                  <span className="text-[10px] uppercase font-mono text-[#D4AF37]">Currently adjusting:</span>
                  <p className="text-sm font-bold text-white">{selectedEmpToEdit.name} ({selectedEmpToEdit.id})</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Adjustment Name *</label>
                    <input 
                      type="text"
                      className="w-full bg-black border border-zinc-800 p-2 rounded text-white focus:outline-[#D4AF37]"
                      value={empName}
                      onChange={(e) => setEmpName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Designation *</label>
                    <select
                      className="w-full bg-black border border-zinc-800 p-2 rounded text-white cursor-pointer"
                      value={empRole}
                      onChange={(e) => setEmpRole(e.target.value)}
                    >
                      <option value="Store Manager">Store Manager</option>
                      <option value="Fabric Designer">Fabric Designer</option>
                      <option value="Customer Success">Customer Success</option>
                      <option value="Logistics Handler">Logistics Handler</option>
                      <option value="Tailor Moderator">Tailor Moderator</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Base Salary BDT *</label>
                    <input 
                      type="number"
                      className="w-full bg-black border border-zinc-800 p-2 rounded text-white font-mono focus:outline-[#D4AF37]"
                      value={empSalary}
                      onChange={(e) => setEmpSalary(Number(e.target.value))}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Operations status *</label>
                    <select
                      className="w-full bg-black border border-zinc-800 p-2 rounded text-white cursor-pointer"
                      value={empStatus}
                      onChange={(e) => setEmpStatus(e.target.value as any)}
                    >
                      <option value="Active">Active Duty</option>
                      <option value="On Leave">On Scheduled Leave</option>
                    </select>
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* 4. Discharge Employee */}
      {subPage === 'employees-remove' && (
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl space-y-4" id="discharge-employees">
          <span className="text-[10px] uppercase text-[#D4AF37] font-mono block font-black">Discharge Staff Registry:</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
            {employees.map(emp => (
              <div 
                key={emp.id}
                className="p-3.5 bg-black rounded-lg border border-zinc-900 flex justify-between items-center"
              >
                <div className="text-left font-sans">
                  <span className="font-extrabold text-[12px] text-zinc-200 block">{emp.name}</span>
                  <span className="text-[10px] text-zinc-500 block font-mono">{emp.role} (ID: {emp.id})</span>
                </div>
                <button
                  onClick={() => handleDeleteEmployee(emp.id)}
                  className="bg-red-500/15 hover:bg-red-500 text-red-500 hover:text-white p-2.5 rounded-lg border border-red-500/10 cursor-pointer transition-colors duration-200"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Create Access Role */}
      {subPage === 'roles-create' && (
        <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-xl shadow-lg max-w-xl" id="create-new-access-role">
          <form onSubmit={handleCreateRoleSubmit} className="space-y-4 text-xs font-sans">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Corporate Rule Title *</label>
                <input 
                  type="text"
                  placeholder="e.g. Audit Inspector"
                  className="w-full bg-black border border-zinc-800 p-2.5 rounded text-white focus:outline-[#D4AF37]"
                  value={roleName}
                  onChange={(e) => setRoleName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Authority Area Scope *</label>
                <select
                  className="w-full bg-black border border-zinc-800 p-2.5 rounded text-white cursor-pointer"
                  value={roleScope}
                  onChange={(e) => setRoleScope(e.target.value)}
                >
                  <option value="Global">Global Full</option>
                  <option value="Catalog">Catalog Only</option>
                  <option value="Finance & CRM">Finance & CRM Only</option>
                </select>
              </div>
            </div>

            <div className="space-y-2 border-t border-zinc-900 pt-3">
              <span className="block text-[10px] text-zinc-500 font-mono uppercase-key mb-1">Check access rights checkpoints:</span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { k: 'PRODUCTS_WRITE', l: 'Apparel Catalog Publishing' },
                  { k: 'DAILY_SALES', l: 'Live Revenue charts access' },
                  { k: 'MANAGE_ORDERS', l: 'Order pipelines status changes' },
                  { k: 'SUPPORT_TICKETS', l: 'Support CRM resolutions' }
                ].map(p => (
                  <label key={p.k} className="flex items-center space-x-2 p-2 bg-black rounded border border-zinc-900 text-zinc-300 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={rolePrefs.includes(p.k)}
                      onChange={() => handleCheckboxToggle(p.k)}
                      className="accent-[#D4AF37]"
                    />
                    <span>{p.l}</span>
                  </label>
                ))}
              </div>
            </div>
          </form>
        </div>
      )}

      {/* 6. Assign Security Role */}
      {subPage === 'roles-assign' && (
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl max-w-lg space-y-4" id="assign-role-checkpoint">
          <span className="text-[10px] uppercase text-[#D4AF37] font-mono block font-black">Assign Custom Access Certification:</span>
          <p className="text-[11px] text-zinc-500 italic">Select an onboarded staff email to elevate authorization keys.</p>
          
          <div className="space-y-3.5 pt-2">
            {employees.map(emp => (
              <div key={emp.id} className="p-3 bg-black rounded-lg border border-zinc-900 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-white block">{emp.name} ({emp.email})</span>
                  <span className="text-[9px] text-[#D4AF37] font-mono leading-none font-bold uppercase">Designation: {emp.role}</span>
                </div>
                <select
                  className="bg-zinc-900 border border-zinc-800 text-[#D4AF37] rounded px-3 py-1 text-[11px] font-bold cursor-pointer font-mono uppercase"
                  value={emp.role}
                  onChange={async (e) => {
                    const nextList = employees.map(m => m.id === emp.id ? { ...m, role: e.target.value } : m);
                    setEmployees(nextList);
                    localStorage.setItem('vogue_employees_list', JSON.stringify(nextList));
                    const target = nextList.find(m => m.id === emp.id);
                    if (target) await saveEmployee(target);
                    showBanner(`Elevated security clearance of ${emp.name} to ${e.target.value}`);
                  }}
                >
                  <option value="Store Manager">Store Manager</option>
                  <option value="Fabric Designer">Fabric Designer</option>
                  <option value="Customer Success">Customer Success</option>
                  <option value="Logistics Handler">Logistics Handler</option>
                  <option value="Tailor Moderator">Tailor Moderator</option>
                </select>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. Remove Security Certificate */}
      {subPage === 'roles-remove' && (
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl max-w-lg space-y-4" id="revoke-role-checkpoint">
          <span className="text-[10px] uppercase text-red-500 font-mono block font-black">Revoke Security Authority Certificates:</span>
          <p className="text-[11px] text-zinc-500 leading-relaxed italic">Select an active staff profile to completely disable admin console permissions, returning their authorization status to ground level.</p>
          
          <div className="space-y-3 pt-2">
            {employees.map(emp => (
              <div key={emp.id} className="p-3 bg-black rounded border border-zinc-900 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-zinc-300 block">{emp.name} ({emp.email})</span>
                  <span className="text-[9px] text-red-400 font-mono font-bold leading-none">ACTIVE KEY: {emp.role.toUpperCase()}_CERTIFIED</span>
                </div>
                <button
                  onClick={async () => {
                    const freshList = employees.map(m => m.id === emp.id ? { ...m, role: 'Customer Success' } : m);
                    setEmployees(freshList);
                    localStorage.setItem('vogue_employees_list', JSON.stringify(freshList));
                    const target = freshList.find(m => m.id === emp.id);
                    if (target) await saveEmployee(target);
                    showBanner(`Revoked elevated key for ${emp.name}. Demoted to customer support tier.`);
                  }}
                  className="bg-red-500/10 hover:bg-red-650 hover:text-white text-red-500 px-3 py-1.5 rounded-lg text-[10px] uppercase font-mono font-bold cursor-pointer border border-red-500/10 transition"
                >
                  Revoke Certificate
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- Common Action Footer for Employee / Roles --- */}
      <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-center gap-3" id="staff-action-box">
        <div className="flex items-center space-x-2 text-zinc-500 text-[10px] font-mono uppercase tracking-wider">
          <Info size={14} className="text-[#D4AF37]" />
          <span>On-the-fly corporate credential commitment platform</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {/* Reset Button */}
          <button 
            onClick={handleResetAction}
            className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-400 hover:text-white font-mono font-bold text-[10px] uppercase cursor-pointer rounded transition flex items-center space-x-1"
            id="staff-btn-reset"
          >
            <RotateCcw size={12} />
            <span>Reset Form</span>
          </button>

          {/* Update Button */}
          <button 
            onClick={handleUpdateAction}
            className="px-4 py-2 bg-zinc-900 hover:bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 font-mono font-bold text-[10px] uppercase cursor-pointer rounded transition"
            id="staff-btn-update"
          >
            Update Employee
          </button>

          {/* Save Button */}
          <button 
            onClick={handleSaveAction}
            className="px-4 py-2 bg-black hover:bg-zinc-900 border border-emerald-500/30 text-emerald-400 font-mono font-bold text-[10px] uppercase cursor-pointer rounded transition"
            id="staff-btn-save"
          >
            Save Employee
          </button>

          {/* Confirm Button */}
          <button 
            onClick={handleConfirmAction}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-black font-mono font-black text-[10px] uppercase cursor-pointer rounded transition flex items-center space-x-1"
            id="staff-btn-confirm"
          >
            <Check size={12} />
            <span>Confirm Changes</span>
          </button>
        </div>
      </div>

    </div>
  );
};
