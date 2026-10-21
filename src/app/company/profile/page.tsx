'use client';

import { useState } from 'react';
import { useCompanyEmployees, useDeleteCompanyEmployee } from '@/features/documents/hooks';
import { Employee } from '@/features/documents/api';
import { AddEmployeeModal } from '@/features/documents/components/AddEmployeeModal';
import { EmployeeDetailsModal } from '@/features/documents/components/EmployeeDetailsModal';
import { EditEmployeeModal } from '@/features/documents/components/EditEmployeeModal';
import { ApiError } from '@/lib/api';
import {
  Users,
  UserPlus,
  Search,
  FileText,
  Mail,
  Phone,
  Briefcase,
  Eye,
  Edit2,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export default function CompanyProfilePage() {
  const { data: employees = [], isLoading: loadingEmployees } = useCompanyEmployees();
  const deleteEmployeeMutation = useDeleteCompanyEmployee();

  // Employee Management State
  const [employeeSearch, setEmployeeSearch] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedEmployeeForView, setSelectedEmployeeForView] = useState<Employee | null>(null);
  const [selectedEmployeeForEdit, setSelectedEmployeeForEdit] = useState<Employee | null>(null);
  const [deletingEmployeeId, setDeletingEmployeeId] = useState<string | null>(null);

  const [employeeFeedbackMsg, setEmployeeFeedbackMsg] = useState<string | null>(null);
  const [employeeErrorMsg, setEmployeeErrorMsg] = useState<string | null>(null);

  const handleDeleteEmployee = async (employee: Employee) => {
    if (
      !confirm(
        `Are you sure you want to remove employee "${employee.name}" and delete all associated document records from private storage?`,
      )
    ) {
      return;
    }

    setDeletingEmployeeId(employee.id);
    setEmployeeErrorMsg(null);
    try {
      await deleteEmployeeMutation.mutateAsync(employee.id);
      setEmployeeFeedbackMsg(`Employee "${employee.name}" removed successfully.`);
      setTimeout(() => setEmployeeFeedbackMsg(null), 4000);
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setEmployeeErrorMsg(err.message);
      } else {
        setEmployeeErrorMsg('Failed to delete employee. Please try again.');
      }
    } finally {
      setDeletingEmployeeId(null);
    }
  };

  const filteredEmployees = employees.filter((emp) => {
    const q = employeeSearch.toLowerCase();
    return (
      emp.name.toLowerCase().includes(q) ||
      (emp.email && emp.email.toLowerCase().includes(q)) ||
      (emp.phone && emp.phone.toLowerCase().includes(q)) ||
      (emp.position && emp.position.toLowerCase().includes(q))
    );
  });

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#001254] tracking-tight">
          Profile Management
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Add and manage your company employees, view official Emirates ID and Passport records, and update details.
        </p>
      </div>

      {/* Global Feedback Banners */}
      {employeeFeedbackMsg && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-2 text-xs font-semibold text-emerald-800 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{employeeFeedbackMsg}</span>
        </div>
      )}

      {employeeErrorMsg && (
        <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-2 text-xs font-semibold text-red-800 animate-in fade-in">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{employeeErrorMsg}</span>
        </div>
      )}

      {/* Main Employee Management Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <span>Profile Directory</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {employees.length} {employees.length === 1 ? 'employee' : 'employees'}
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                Register staff, store Emirates ID & Passport documents, and manage records.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search Box */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={employeeSearch}
                onChange={(e) => setEmployeeSearch(e.target.value)}
                placeholder="Search staff by name, email..."
                className="w-full sm:w-64 pl-9 pr-3 py-2 bg-slate-50 text-slate-900 rounded-xl text-xs border border-slate-200 focus:bg-white focus:border-[#001254] focus:outline-none transition-colors"
              />
            </div>

            {/* Add Employee Button */}
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 bg-[#001254] hover:bg-[#001a75] text-white rounded-xl text-xs font-bold shadow-md shadow-[#001254]/20 flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Employee</span>
            </button>
          </div>
        </div>

        {/* Employee List or Table */}
        {loadingEmployees ? (
          <div className="p-16 flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 text-[#001254] animate-spin mb-3" />
            <p className="text-xs text-slate-500">Loading registered employee roster...</p>
          </div>
        ) : employees.length === 0 ? (
          /* Empty State */
          <div className="p-12 bg-slate-50/60 rounded-3xl border border-dashed border-slate-200 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#001254] flex items-center justify-center mx-auto">
              <Users className="w-7 h-7" />
            </div>
            <div className="space-y-1 max-w-sm mx-auto">
              <h3 className="text-base font-bold text-slate-900">No employees registered yet</h3>
              <p className="text-xs text-slate-500">
                Register your first company employee with basic information and Emirates ID or Passport documents.
              </p>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#001254] hover:bg-[#001a75] text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Your First Employee</span>
            </button>
          </div>
        ) : filteredEmployees.length === 0 ? (
          /* No Search Results */
          <div className="p-8 text-center text-xs text-slate-500">
            No employees found matching &quot;{employeeSearch}&quot;.
          </div>
        ) : (
          /* Responsive Employee Table */
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200/80 text-slate-600 font-semibold uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4">Employee</th>
                  <th className="py-3.5 px-4">Contact</th>
                  <th className="py-3.5 px-4">Role / Title</th>
                  <th className="py-3.5 px-4">Documents</th>
                  <th className="py-3.5 px-4">Registered</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredEmployees.map((emp) => {
                  const docCount = emp._count?.documents ?? emp.documents?.length ?? 0;
                  return (
                    <tr
                      key={emp.id}
                      className="hover:bg-slate-50/60 transition-colors group"
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#001254]/10 text-[#001254] font-bold text-xs flex items-center justify-center shrink-0">
                            {emp.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 group-hover:text-[#001254] transition-colors">
                              {emp.name}
                            </p>
                            <p className="text-[11px] text-slate-400 font-mono">
                              ID: {emp.id.slice(0, 8)}...
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 space-y-0.5">
                        <div className="flex items-center gap-1.5 text-slate-700">
                          <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate max-w-[180px]">{emp.email || '—'}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{emp.phone || '—'}</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-slate-700">
                        {emp.position ? (
                          <span className="inline-flex items-center gap-1 font-medium">
                            <Briefcase className="w-3 h-3 text-slate-400" />
                            {emp.position}
                          </span>
                        ) : (
                          <span className="text-slate-400">Not specified</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <button
                          onClick={() => setSelectedEmployeeForView(emp)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-50 text-[#001254] hover:bg-blue-100 transition-colors cursor-pointer"
                        >
                          <FileText className="w-3 h-3" />
                          <span>
                            {docCount} {docCount === 1 ? 'doc' : 'docs'}
                          </span>
                        </button>
                      </td>

                      <td className="py-3.5 px-4 text-slate-500">
                        {new Date(emp.createdAt).toLocaleDateString(undefined, {
                          dateStyle: 'short',
                        })}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {/* View Details & Documents */}
                          <button
                            onClick={() => setSelectedEmployeeForView(emp)}
                            title="View Employee & Documents"
                            className="p-1.5 text-slate-500 hover:text-[#001254] hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Edit Employee */}
                          <button
                            onClick={() => setSelectedEmployeeForEdit(emp)}
                            title="Edit Employee Information"
                            className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>

                          {/* Delete Employee */}
                          <button
                            onClick={() => handleDeleteEmployee(emp)}
                            disabled={deletingEmployeeId === emp.id}
                            title="Delete Employee"
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                          >
                            {deletingEmployeeId === emp.id ? (
                              <Loader2 className="w-4 h-4 animate-spin text-red-600" />
                            ) : (
                              <Trash2 className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* THREE-STEP ADD EMPLOYEE MODAL */}
      <AddEmployeeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={(createdName) => {
          setEmployeeFeedbackMsg(`Employee "${createdName}" successfully registered and documents saved securely.`);
          setTimeout(() => setEmployeeFeedbackMsg(null), 5000);
        }}
      />

      {/* EMPLOYEE DETAILS & ASSOCIATED DOCUMENTS MODAL */}
      <EmployeeDetailsModal
        employee={selectedEmployeeForView}
        onClose={() => setSelectedEmployeeForView(null)}
        onEdit={(emp) => setSelectedEmployeeForEdit(emp)}
      />

      {/* EDIT EMPLOYEE MODAL */}
      <EditEmployeeModal
        key={selectedEmployeeForEdit?.id || 'none'}
        employee={selectedEmployeeForEdit}
        isOpen={Boolean(selectedEmployeeForEdit)}
        onClose={() => setSelectedEmployeeForEdit(null)}
        onSuccess={() => {
          setEmployeeFeedbackMsg('Employee information updated successfully.');
          setTimeout(() => setEmployeeFeedbackMsg(null), 4000);
        }}
      />
    </div>
  );
}
