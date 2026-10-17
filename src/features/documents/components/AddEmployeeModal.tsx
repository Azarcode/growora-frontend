'use client';

import { useState } from 'react';
import { useRegisterEmployeeWithDocument } from '../hooks';
import { registerEmployeeStep1Schema } from '../schemas';
import { ApiError } from '@/lib/api';
import {
  User,
  Mail,
  Phone,
  Briefcase,
  FileText,
  Upload,
  CheckCircle2,
  AlertCircle,
  X,
  ArrowRight,
  ArrowLeft,
  Loader2,
  FileCheck,
  RefreshCw,
  Eye,
  Shield,
} from 'lucide-react';

interface AddEmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (employeeName: string) => void;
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

const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25MB
const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/jpg',
  'image/png',
];

export function AddEmployeeModal({ isOpen, onClose, onSuccess }: AddEmployeeModalProps) {
  const registerMutation = useRegisterEmployeeWithDocument();

  // Wizard Step (1, 2, 3)
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  // Step 1: Basic Information
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneCode, setPhoneCode] = useState('+971');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [position, setPosition] = useState('');
  const [step1Errors, setStep1Errors] = useState<Record<string, string>>({});

  // Step 2: Emirates ID or Passport Document
  const [documentType, setDocumentType] = useState<'Emirates ID' | 'Passport'>('Emirates ID');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState<string | null>(null);
  const [step2Error, setStep2Error] = useState<string | null>(null);

  // Global / Step 3 submission status
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  if (!isOpen) return null;

  const resetForm = () => {
    setCurrentStep(1);
    setName('');
    setEmail('');
    setPhoneCode('+971');
    setPhoneNumber('');
    setPosition('');
    setStep1Errors({});
    setDocumentType('Emirates ID');
    setSelectedFile(null);
    if (filePreviewUrl) {
      URL.revokeObjectURL(filePreviewUrl);
      setFilePreviewUrl(null);
    }
    setStep2Error(null);
    setSubmissionError(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  // Step 1 validation
  const validateStep1 = () => {
    setStep1Errors({});
    const fullPhone = `${phoneCode} ${phoneNumber.trim()}`;
    const result = registerEmployeeStep1Schema.safeParse({
      name: name.trim(),
      email: email.trim(),
      phone: fullPhone,
      position: position.trim() || undefined,
    });

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      // Specific check for phone digits
      if (!phoneNumber.trim()) {
        fieldErrors.phone = 'Phone number is required';
      } else if (phoneNumber.trim().length < 7) {
        fieldErrors.phone = 'Phone number must be at least 7 digits';
      }
      setStep1Errors(fieldErrors);
      return false;
    }

    if (!phoneNumber.trim() || phoneNumber.trim().length < 7) {
      setStep1Errors((prev) => ({ ...prev, phone: 'Please enter a valid phone number with at least 7 digits' }));
      return false;
    }

    return true;
  };

  const handleProceedToStep2 = () => {
    if (validateStep1()) {
      setCurrentStep(2);
    }
  };

  // Step 2 file selection
  const handleFileChange = (file: File | null) => {
    setStep2Error(null);
    if (filePreviewUrl) {
      URL.revokeObjectURL(filePreviewUrl);
      setFilePreviewUrl(null);
    }

    if (!file) {
      setSelectedFile(null);
      return;
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      setStep2Error('Only PDF, JPG, JPEG, and PNG files are allowed.');
      setSelectedFile(null);
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setStep2Error('File size exceeds the 25MB limit.');
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
    if (file.type.startsWith('image/')) {
      const preview = URL.createObjectURL(file);
      setFilePreviewUrl(preview);
    }
  };

  const handleProceedToStep3 = () => {
    setStep2Error(null);
    if (!selectedFile) {
      setStep2Error(`Please upload a valid ${documentType} document (PDF, JPG, or PNG) before proceeding.`);
      return;
    }
    setCurrentStep(3);
  };

  // Step 3 final atomic submission
  const handleSubmitRegistration = async () => {
    if (!validateStep1()) {
      setCurrentStep(1);
      return;
    }

    if (!selectedFile) {
      setStep2Error('A document is required to register an employee.');
      setCurrentStep(2);
      return;
    }

    setSubmissionError(null);

    const formData = new FormData();
    formData.append('name', name.trim());
    formData.append('email', email.trim());
    formData.append('phone', `${phoneCode} ${phoneNumber.trim()}`);
    if (position.trim()) {
      formData.append('position', position.trim());
    }
    formData.append('documentType', documentType);
    formData.append('title', `${name.trim()} - ${documentType}`);
    formData.append('file', selectedFile);

    try {
      const createdEmployee = await registerMutation.mutateAsync(formData);
      const savedName = createdEmployee.name || name.trim();
      resetForm();
      onSuccess(savedName);
      onClose();
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setSubmissionError(err.message);
      } else {
        setSubmissionError('Failed to register employee. Please check file validity and try again.');
      }
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="p-6 sm:p-7 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#001254] tracking-tight">
              Register New Employee
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Complete the three-step registration to enroll staff and verify documents.
            </p>
          </div>
          <button
            onClick={handleClose}
            disabled={registerMutation.isPending}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-white transition-colors cursor-pointer disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator Tracker */}
        <div className="px-6 sm:px-8 py-4 bg-white border-b border-slate-100 flex items-center justify-between">
          {/* Step 1 */}
          <div className="flex items-center gap-2.5">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${currentStep === 1
                ? 'bg-[#001254] text-white shadow-sm ring-4 ring-blue-100'
                : currentStep > 1
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-400'
                }`}
            >
              {currentStep > 1 ? <CheckCircle2 className="w-4 h-4" /> : '1'}
            </div>
            <span
              className={`text-xs font-semibold hidden sm:inline ${currentStep === 1 ? 'text-[#001254]' : currentStep > 1 ? 'text-slate-700' : 'text-slate-400'
                }`}
            >
              Basic Info
            </span>
          </div>

          <div className={`flex-1 h-0.5 mx-3 ${currentStep > 1 ? 'bg-emerald-500' : 'bg-slate-200'}`} />

          {/* Step 2 */}
          <div className="flex items-center gap-2.5">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${currentStep === 2
                ? 'bg-[#001254] text-white shadow-sm ring-4 ring-blue-100'
                : currentStep > 2
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-400'
                }`}
            >
              {currentStep > 2 ? <CheckCircle2 className="w-4 h-4" /> : '2'}
            </div>
            <span
              className={`text-xs font-semibold hidden sm:inline ${currentStep === 2 ? 'text-[#001254]' : currentStep > 2 ? 'text-slate-700' : 'text-slate-400'
                }`}
            >
              Document Upload
            </span>
          </div>

          <div className={`flex-1 h-0.5 mx-3 ${currentStep > 2 ? 'bg-emerald-500' : 'bg-slate-200'}`} />

          {/* Step 3 */}
          <div className="flex items-center gap-2.5">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${currentStep === 3
                ? 'bg-[#001254] text-white shadow-sm ring-4 ring-blue-100'
                : 'bg-slate-100 text-slate-400'
                }`}
            >
              3
            </div>
            <span
              className={`text-xs font-semibold hidden sm:inline ${currentStep === 3 ? 'text-[#001254]' : 'text-slate-400'
                }`}
            >
              Review & Submit
            </span>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          {/* STEP 1: BASIC INFORMATION */}
          {currentStep === 1 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="pb-2 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-900">Step 1: EmployeeBasic Information</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Enter the employee&apos;s legal name, email, and phone number for corporate records.
                </p>
              </div>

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
                    onChange={(e) => {
                      setName(e.target.value);
                      if (step1Errors.name) setStep1Errors((prev) => ({ ...prev, name: '' }));
                    }}
                    placeholder="e.g. Tariq Mansoor"
                    className={`w-full pl-10 pr-4 py-3 bg-white text-slate-900 rounded-xl text-sm border focus:outline-none transition-colors ${step1Errors.name
                      ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500/20'
                      : 'border-slate-200 focus:border-[#001254]'
                      }`}
                  />
                </div>
                {step1Errors.name && (
                  <p className="text-xs text-red-600 font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{step1Errors.name}</span>
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (step1Errors.email) setStep1Errors((prev) => ({ ...prev, email: '' }));
                    }}
                    placeholder="e.g. employee@company.ae"
                    className={`w-full pl-10 pr-4 py-3 bg-white text-slate-900 rounded-xl text-sm border focus:outline-none transition-colors ${step1Errors.email
                      ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500/20'
                      : 'border-slate-200 focus:border-[#001254]'
                      }`}
                  />
                </div>
                {step1Errors.email && (
                  <p className="text-xs text-red-600 font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{step1Errors.email}</span>
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-2">
                  <select
                    value={phoneCode}
                    onChange={(e) => setPhoneCode(e.target.value)}
                    className="w-32 px-3 py-3 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none cursor-pointer"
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
                      onChange={(e) => {
                        setPhoneNumber(e.target.value.replace(/[^0-9]/g, ''));
                        if (step1Errors.phone) setStep1Errors((prev) => ({ ...prev, phone: '' }));
                      }}
                      placeholder="50 123 4567"
                      className={`w-full pl-10 pr-4 py-3 bg-white text-slate-900 rounded-xl text-sm border focus:outline-none transition-colors ${step1Errors.phone
                        ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500/20'
                        : 'border-slate-200 focus:border-[#001254]'
                        }`}
                    />
                  </div>
                </div>
                {step1Errors.phone && (
                  <p className="text-xs text-red-600 font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{step1Errors.phone}</span>
                  </p>
                )}
              </div>

              {/* Position / Job Title (Optional) */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Job Title / Role
                  </label>
                  <span className="text-[11px] text-slate-400">Optional</span>
                </div>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    placeholder="e.g. Senior Business Analyst"
                    className="w-full pl-10 pr-4 py-3 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: EMIRATES ID OR PASSPORT DOCUMENT */}
          {currentStep === 2 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="pb-2 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-900">
                  Step 2: Emirates ID or Passport Document
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Upload an official Emirates ID or Passport copy. Accepts PDF, JPG, JPEG, and PNG (up to 25MB).
                </p>
              </div>

              {/* Document Type Selection */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Select Document Type <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDocumentType('Emirates ID')}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${documentType === 'Emirates ID'
                      ? 'border-[#001254] bg-blue-50/70 text-[#001254] shadow-xs ring-2 ring-[#001254]/10'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold ${documentType === 'Emirates ID'
                        ? 'bg-[#001254] text-white'
                        : 'bg-slate-100 text-slate-500'
                        }`}
                    >
                      <Shield className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Emirates ID</p>
                      <p className="text-[11px] text-slate-500">Resident / National ID</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDocumentType('Passport')}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${documentType === 'Passport'
                      ? 'border-[#001254] bg-blue-50/70 text-[#001254] shadow-xs ring-2 ring-[#001254]/10'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold ${documentType === 'Passport'
                        ? 'bg-[#001254] text-white'
                        : 'bg-slate-100 text-slate-500'
                        }`}
                    >
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Passport Copy</p>
                      <p className="text-[11px] text-slate-500">International Passport</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Upload Dropzone */}
              {!selectedFile ? (
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Upload File <span className="text-red-500">*</span>
                  </label>
                  <label
                    className={`border-2 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:bg-slate-50/60 ${step2Error
                      ? 'border-red-400 bg-red-50/30'
                      : 'border-slate-300 hover:border-[#001254]'
                      }`}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#001254] flex items-center justify-center mb-3">
                      <Upload className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-bold text-slate-900">
                      Click to choose or drag and drop your {documentType} file
                    </p>
                    <p className="text-xs text-slate-500 mt-1 max-w-sm">
                      PDF, JPG, JPEG, or PNG supported (Maximum file size 25MB)
                    </p>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                      className="hidden"
                      onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                    />
                  </label>
                </div>
              ) : (
                /* Selected File Card & Preview */
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Selected Document
                    </label>
                    <label className="text-xs font-bold text-[#001254] hover:underline flex items-center gap-1 cursor-pointer">
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Replace Document</span>
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                        className="hidden"
                        onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                      />
                    </label>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#001254] shrink-0">
                        {selectedFile.type.startsWith('image/') ? (
                          <Eye className="w-5 h-5 text-indigo-600" />
                        ) : (
                          <FileText className="w-5 h-5 text-rose-600" />
                        )}
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {selectedFile.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {formatFileSize(selectedFile.size)} • {documentType}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleFileChange(null)}
                      className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-white transition-colors cursor-pointer"
                      title="Remove file"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Image Preview if applicable */}
                  {filePreviewUrl && (
                    <div className="mt-3 p-3 bg-slate-50 rounded-2xl border border-slate-200">
                      <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                        Image Preview
                      </p>
                      <div className="relative h-44 w-full rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center border border-slate-200/60">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={filePreviewUrl}
                          alt="Document Preview"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    </div>
                  )}

                  {selectedFile.type === 'application/pdf' && (
                    <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 text-xs text-blue-900 flex items-center gap-2">
                      <FileCheck className="w-4 h-4 text-blue-700 shrink-0" />
                      <span>PDF Document verified ({formatFileSize(selectedFile.size)}). Ready for encrypted storage in Cloudflare R2.</span>
                    </div>
                  )}
                </div>
              )}

              {step2Error && (
                <div className="p-3.5 bg-red-50 rounded-xl border border-red-200 flex items-center gap-2 text-xs font-semibold text-red-700">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{step2Error}</span>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: REVIEW AND SUBMIT */}
          {currentStep === 3 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="pb-2 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-900">Step 3: Review and Submit</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Verify the Employeedetails and attached document before final registration.
                </p>
              </div>

              {submissionError && (
                <div className="p-4 bg-red-50 rounded-2xl border border-red-200 flex items-center gap-3 text-xs sm:text-sm font-semibold text-red-700">
                  <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
                  <span>{submissionError}</span>
                </div>
              )}

              {/* Review Card 1: EmployeeDetails */}
              <div className="bg-slate-50/70 rounded-2xl border border-slate-200/80 p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200/60">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                    <User className="w-4 h-4 text-[#001254]" />
                    EmployeeInformation
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="text-xs font-bold text-[#001254] hover:underline cursor-pointer"
                  >
                    Edit Info
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs font-medium text-slate-400">Full Name</p>
                    <p className="font-bold text-slate-900">{name}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Email Address</p>
                    <p className="font-semibold text-slate-800 break-all">{email}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Contact Phone</p>
                    <p className="font-semibold text-slate-800">
                      {phoneCode} {phoneNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Job Title / Role</p>
                    <p className="font-semibold text-slate-800">
                      {position.trim() || 'Not specified'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Review Card 2: Attached Document */}
              <div className="bg-slate-50/70 rounded-2xl border border-slate-200/80 p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200/60">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#001254]" />
                    Attached Official Document
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="text-xs font-bold text-[#001254] hover:underline cursor-pointer"
                  >
                    Change File
                  </button>
                </div>

                {selectedFile ? (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#001254] shrink-0 font-bold">
                      <FileCheck className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {selectedFile.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {documentType} • {formatFileSize(selectedFile.size)}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-red-500">No document attached.</p>
                )}
              </div>

              {/* Data Security Note */}
              <div className="p-4 bg-emerald-50/80 rounded-2xl border border-emerald-200/80 flex items-start gap-3">
                <Shield className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-800 leading-relaxed">
                  <p className="font-bold">Private Storage Compliance</p>
                  <p className="text-[11px] text-emerald-700 mt-0.5">
                    Upon submission, document metadata will be recorded in PostgreSQL and the encrypted file will be stored in your company&apos;s private Cloudflare R2 bucket.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3">
          {currentStep === 1 ? (
            <button
              type="button"
              onClick={handleClose}
              disabled={registerMutation.isPending}
              className="px-5 py-2.5 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded-xl text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCurrentStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2) : 1))}
              disabled={registerMutation.isPending}
              className="px-5 py-2.5 border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          )}

          {currentStep === 1 && (
            <button
              type="button"
              onClick={handleProceedToStep2}
              className="px-6 py-2.5 bg-[#001254] hover:bg-[#001a75] text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-[#001254]/20 flex items-center gap-2 cursor-pointer"
            >
              <span>Continue to Step 2</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {currentStep === 2 && (
            <button
              type="button"
              onClick={handleProceedToStep3}
              className="px-6 py-2.5 bg-[#001254] hover:bg-[#001a75] text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-[#001254]/20 flex items-center gap-2 cursor-pointer"
            >
              <span>Review Details (Step 3)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {currentStep === 3 && (
            <button
              type="button"
              onClick={handleSubmitRegistration}
              disabled={registerMutation.isPending}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-emerald-600/20 flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {registerMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Enrolling Employee...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Submit & Register Employee</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
