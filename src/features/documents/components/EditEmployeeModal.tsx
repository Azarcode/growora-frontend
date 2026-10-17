'use client';

import { useState } from 'react';
import { Employee } from '../api';
import { useUpdateCompanyEmployee } from '../hooks';
import { employeeSchema } from '../schemas';
import { ApiError } from '@/lib/api';
import {
  User,
  Mail,
  Phone,
  Briefcase,
  X,
  Loader2,
  AlertCircle,
  Save,
} from 'lucide-react';

interface EditEmployeeModalProps {
  employee: Employee | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const COUNTRY_CODES = [
  { code: '+971', country: 'UAE' },
  { code: '+966', country: 'KSA' },
  { code: '+974', country: 'QAT' },
  { code: '+965', country: 'KWT' },
  { code: '+968', country: 'OMN' },
  { code: '+973', country: 'BHR' },
  { code: '+1', country: 'USA' },
  { code: '+44', country: 'UK' },
  { code: '+91', country: 'IND' },
  { code: '+20', country: 'EGY' },
  { code: '+92', country: 'PAK' },
  { code: '+63', country: 'PHL' },
  { code: '+962', country: 'JOR' },
  { code: '+961', country: 'LBN' },
];

export function EditEmployeeModal({
  employee,
  isOpen,
  onClose,
  onSuccess,
}: EditEmployeeModalProps) {
  const updateMutation = useUpdateCompanyEmployee();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneCode, setPhoneCode] = useState('+971');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [position, setPosition] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);

  // Sync state during render when employee changes (React-recommended pattern, no useEffect needed)
  const [prevEmployeeId, setPrevEmployeeId] = useState<string | null>(null);
  const currentId = employee?.id ?? null;

  if (currentId !== prevEmployeeId) {
    setPrevEmployeeId(currentId);
    setName(employee?.name || '');
    setEmail(employee?.email || '');
    setPosition(employee?.position || '');
    const raw = employee?.phone || '';
    const matched = COUNTRY_CODES.find((c) => raw.startsWith(c.code));
    if (matched) {
      setPhoneCode(matched.code);
      setPhoneNumber(raw.slice(matched.code.length).trim());
    } else {
      setPhoneCode('+971');
      setPhoneNumber(raw);
    }
    setErrors({});
    setServerError(null);
  }

  if (!isOpen || !employee) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setServerError(null);

    const fullPhone = `${phoneCode} ${phoneNumber.trim()}`;
    const validation = employeeSchema.safeParse({
      name: name.trim(),
      email: email.trim(),
      phone: fullPhone,
      position: position.trim() || undefined,
    });

    if (!validation.success) {
      const errMap: Record<string, string> = {};
      validation.error.issues.forEach((err) => {
        if (err.path[0]) errMap[err.path[0] as string] = err.message;
      });
      if (!phoneNumber.trim()) errMap.phone = 'Phone number is required';
      setErrors(errMap);
      return;
    }

    try {
      await updateMutation.mutateAsync({
        id: employee.id,
        data: {
          name: name.trim(),
          email: email.trim(),
          phone: fullPhone,
          position: position.trim() || undefined,
        },
      });
      onSuccess();
      onClose();
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setServerError(err.message);
      } else {
        setServerError('Failed to update employee details. Please try again.');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
          <div>
            <h2 className="text-xl font-bold text-[#001254]">Edit Employee Details</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Update legal name, corporate email, and contact number.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {serverError && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs font-semibold text-red-700">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{serverError}</span>
            </div>
          )}

          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Full Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Employee full legal name"
                className={`w-full pl-10 pr-4 py-2.5 bg-white text-slate-900 rounded-xl text-sm border focus:outline-none transition-colors ${
                  errors.name ? 'border-red-500' : 'border-slate-200 focus:border-[#001254]'
                }`}
              />
            </div>
            {errors.name && <p className="text-xs text-red-600 font-medium">{errors.name}</p>}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Email Address <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="employee@company.ae"
                className={`w-full pl-10 pr-4 py-2.5 bg-white text-slate-900 rounded-xl text-sm border focus:outline-none transition-colors ${
                  errors.email ? 'border-red-500' : 'border-slate-200 focus:border-[#001254]'
                }`}
              />
            </div>
            {errors.email && <p className="text-xs text-red-600 font-medium">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <select
                value={phoneCode}
                onChange={(e) => setPhoneCode(e.target.value)}
                className="w-32 px-3 py-2.5 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none cursor-pointer"
              >
                {COUNTRY_CODES.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.country} ({item.code})
                  </option>
                ))}
              </select>
              <div className="relative flex-1">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="50 123 4567"
                  className={`w-full pl-10 pr-4 py-2.5 bg-white text-slate-900 rounded-xl text-sm border focus:outline-none transition-colors ${
                    errors.phone ? 'border-red-500' : 'border-slate-200 focus:border-[#001254]'
                  }`}
                />
              </div>
            </div>
            {errors.phone && <p className="text-xs text-red-600 font-medium">{errors.phone}</p>}
          </div>

          {/* Position */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Job Title / Role
            </label>
            <div className="relative">
              <Briefcase className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                placeholder="e.g. Senior Business Analyst"
                className="w-full pl-10 pr-4 py-2.5 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={updateMutation.isPending}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded-xl text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={updateMutation.isPending}
              className="px-5 py-2 bg-[#001254] hover:bg-[#001a75] text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-[#001254]/20 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {updateMutation.isPending ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
