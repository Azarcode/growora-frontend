'use client';

import { useState } from 'react';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Sidebar } from '@/components/layout/sidebar';
import {
  useEmployee,
  useAdmins,
  useCreateAdmin,
  useUpdateAdmin,
  useDeleteAdmin,
} from '@/features/admin/hooks';
import {
  createAdminSchema,
  updateAdminSchema,
} from '@/features/admin/schemas';
import { User } from '@/types';
import { ApiError } from '@/lib/api';
import { Plus, Edit2, Trash2, X, AlertTriangle, Eye, EyeOff } from 'lucide-react';

interface EmployeeFormProps {
  Employee: User;
}

function EmployeeForm({ Employee }: EmployeeFormProps) {
  const updateAdminMutation = useUpdateAdmin();
  const [name, setName] = useState(Employee.name);
  const [email, setEmail] = useState(Employee.email);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const input = {
      name,
      email,
      ...(password.trim() ? { password: password.trim() } : {}),
    };
    const validation = updateAdminSchema.safeParse(input);
    if (!validation.success) {
      const err = validation.error.format();
      setMessage({
        type: 'error',
        text: err.name?._errors[0] || err.email?._errors[0] || err.password?._errors[0] || 'Invalid inputs',
      });
      return;
    }

    updateAdminMutation.mutate(
      { id: Employee.id, input: validation.data },
      {
        onSuccess: () => {
          setPassword('');
          setMessage({ type: 'success', text: 'Employee and credentials updated successfully.' });
        },
        onError: (err: unknown) => {
          const msg = err instanceof ApiError ? err.message : 'Failed to update Employee.';
          setMessage({ type: 'error', text: msg });
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      {message && (
        <div
          className={`p-3 rounded-lg text-sm ${message.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-red-50 text-red-800 border border-red-200'
            }`}
        >
          {message.text}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Email Address
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#001254]"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          New Password <span className="text-slate-400 font-normal text-xs">(Leave blank to keep current)</span>
        </label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min 6 characters to change password"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#001254]"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-500 mb-1.5">
          Role
        </label>
        <input
          type="text"
          value={Employee.role}
          disabled
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-100 text-sm text-slate-500 cursor-not-allowed"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={updateAdminMutation.isPending}
          className="px-5 py-2.5 bg-[#001254] hover:bg-[#000c3b] disabled:bg-slate-300 text-white rounded-xl text-sm font-semibold transition-all shadow-sm shadow-[#001254]/20 cursor-pointer disabled:cursor-not-allowed flex items-center gap-2"
        >
          {updateAdminMutation.isPending ? (
            <>
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Saving...
            </>
          ) : (
            'Save Changes'
          )}
        </button>
      </div>
    </form>
  );
}

export default function SettingsPage() {
  const { data: Employee, isLoading: isEmployeeLoading } = useEmployee();
  const { data: admins, isLoading: isAdminsLoading } = useAdmins();

  const createAdminMutation = useCreateAdmin();
  const updateAdminMutation = useUpdateAdmin();
  const deleteAdminMutation = useDeleteAdmin();

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<User | null>(null);
  const [deletingAdmin, setDeletingAdmin] = useState<User | null>(null);

  // Add Admin form state
  const [addName, setAddName] = useState('');
  const [addEmail, setAddEmail] = useState('');
  const [addPassword, setAddPassword] = useState('');
  const [addErrors, setAddErrors] = useState<{ name?: string; email?: string; password?: string }>({});
  const [addServerError, setAddServerError] = useState<string | null>(null);

  // Edit Admin form state
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPassword, setEditPassword] = useState('');
  const [showEditPassword, setShowEditPassword] = useState(false);
  const [editErrors, setEditErrors] = useState<{ name?: string; email?: string; password?: string }>({});
  const [editServerError, setEditServerError] = useState<string | null>(null);

  // General notification banner
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Handle Add Admin
  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAddErrors({});
    setAddServerError(null);

    const validation = createAdminSchema.safeParse({
      name: addName,
      email: addEmail,
      password: addPassword,
    });

    if (!validation.success) {
      const err = validation.error.format();
      setAddErrors({
        name: err.name?._errors[0],
        email: err.email?._errors[0],
        password: err.password?._errors[0],
      });
      return;
    }

    createAdminMutation.mutate(validation.data, {
      onSuccess: () => {
        setIsAddModalOpen(false);
        setAddName('');
        setAddEmail('');
        setAddPassword('');
        setBanner({ type: 'success', text: 'New admin created successfully.' });
      },
      onError: (err: unknown) => {
        const msg = err instanceof ApiError ? err.message : 'Failed to create admin.';
        setAddServerError(msg);
      },
    });
  };

  // Handle Edit Admin
  const openEditModal = (admin: User) => {
    setEditingAdmin(admin);
    setEditName(admin.name);
    setEditEmail(admin.email);
    setEditPassword('');
    setShowEditPassword(false);
    setEditErrors({});
    setEditServerError(null);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAdmin) return;
    setEditErrors({});
    setEditServerError(null);

    const input = {
      name: editName,
      email: editEmail,
      ...(editPassword.trim() ? { password: editPassword.trim() } : {}),
    };

    const validation = updateAdminSchema.safeParse(input);

    if (!validation.success) {
      const err = validation.error.format();
      setEditErrors({
        name: err.name?._errors[0],
        email: err.email?._errors[0],
        password: err.password?._errors[0],
      });
      return;
    }

    updateAdminMutation.mutate(
      { id: editingAdmin.id, input: validation.data },
      {
        onSuccess: () => {
          setEditingAdmin(null);
          setBanner({ type: 'success', text: 'Admin updated successfully.' });
        },
        onError: (err: unknown) => {
          const msg = err instanceof ApiError ? err.message : 'Failed to update admin.';
          setEditServerError(msg);
        },
      },
    );
  };

  // Handle Delete Admin
  const handleDeleteConfirm = () => {
    if (!deletingAdmin) return;

    deleteAdminMutation.mutate(deletingAdmin.id, {
      onSuccess: () => {
        setDeletingAdmin(null);
        setBanner({ type: 'success', text: 'Admin deleted successfully.' });
      },
      onError: (err: unknown) => {
        const msg = err instanceof ApiError ? err.message : 'Failed to delete admin.';
        setDeletingAdmin(null);
        setBanner({ type: 'error', text: msg });
      },
    });
  };

  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col md:flex-row bg-white">
        <Sidebar />

        <main className="flex-1 p-6 md:p-10 max-w-5xl">
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Settings
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Manage your personal Employee and system administrators
            </p>
          </div>

          {banner && (
            <div
              className={`mb-6 p-4 rounded-lg flex items-center justify-between text-sm ${banner.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
                }`}
            >
              <span>{banner.text}</span>
              <button
                onClick={() => setBanner(null)}
                className="text-slate-500 hover:text-slate-700 ml-4 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Section 1: My Employee */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm mb-10">
            <h2 className="text-lg font-semibold text-slate-900 mb-1">
              My Employee
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              View and update your administrator credentials
            </p>

            {isEmployeeLoading ? (
              <div className="py-6 flex items-center gap-2 text-sm text-slate-500">
                <span className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                Loading Employee...
              </div>
            ) : Employee ? (
              <EmployeeForm key={Employee.id} Employee={Employee} />
            ) : null}
          </section>

          {/* Section 2: Admin Management */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Admin Management
                </h2>
                <p className="text-sm text-slate-500 mt-0.5">
                  View and manage administrators registered in the application
                </p>
              </div>

              <button
                onClick={() => {
                  setIsAddModalOpen(true);
                  setAddErrors({});
                  setAddServerError(null);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#001254] hover:bg-[#000c3b] text-white rounded-xl text-sm font-semibold transition-all shadow-sm shadow-[#001254]/20 cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add Admin</span>
              </button>
            </div>

            {isAdminsLoading ? (
              <div className="py-8 flex items-center justify-center text-sm text-slate-500 gap-2">
                <span className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                Loading administrators...
              </div>
            ) : !admins || admins.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-500">
                No administrators found.
              </div>
            ) : (
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-medium">
                    <tr>
                      <th className="py-3 px-4">Name</th>
                      <th className="py-3 px-4">Email</th>
                      <th className="py-3 px-4">Role</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {admins.map((admin) => (
                      <tr key={admin.id} className="hover:bg-slate-50/50">
                        <td className="py-3.5 px-4 font-medium text-slate-900">
                          {admin.name}
                          {admin.id === Employee?.id && (
                            <span className="ml-2 px-2 py-0.5 text-xs bg-slate-100 text-slate-600 rounded">
                              You
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          {admin.email}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800">
                            {admin.role}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-2">
                          <button
                            onClick={() => openEditModal(admin)}
                            className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors inline-flex cursor-pointer"
                            title="Edit Admin"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeletingAdmin(admin)}
                            className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors inline-flex cursor-pointer"
                            title="Delete Admin"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* ADD ADMIN MODAL */}
          {isAddModalOpen && (
            <div className="fixed inset-0 bg-slate-900/40 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-md w-full p-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                  <h3 className="text-lg font-bold text-slate-900">
                    Add New Admin
                  </h3>
                  <button
                    onClick={() => setIsAddModalOpen(false)}
                    className="p-1 text-slate-400 hover:text-slate-600 rounded cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {addServerError && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                    {addServerError}
                  </div>
                )}

                <form onSubmit={handleAddSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={addName}
                      onChange={(e) => setAddName(e.target.value)}
                      placeholder="e.g. Alex Smith"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                    {addErrors.name && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={addEmail}
                      onChange={(e) => setAddEmail(e.target.value)}
                      placeholder="alex@growora.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                    {addErrors.email && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      value={addPassword}
                      onChange={(e) => setAddPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                    {addErrors.password && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.password}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-3">
                    <button
                      type="button"
                      onClick={() => setIsAddModalOpen(false)}
                      className="px-4 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={createAdminMutation.isPending}
                      className="px-5 py-2.5 bg-[#001254] hover:bg-[#000c3b] disabled:bg-slate-300 text-white rounded-xl text-sm font-semibold transition-all shadow-sm shadow-[#001254]/20 flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                    >
                      {createAdminMutation.isPending ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Creating...
                        </>
                      ) : (
                        'Create Admin'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* EDIT ADMIN MODAL */}
          {editingAdmin && (
            <div className="fixed inset-0 bg-slate-900/40 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-md w-full p-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                  <h3 className="text-lg font-bold text-slate-900">
                    Edit Admin
                  </h3>
                  <button
                    onClick={() => setEditingAdmin(null)}
                    className="p-1 text-slate-400 hover:text-slate-600 rounded cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {editServerError && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                    {editServerError}
                  </div>
                )}

                <form onSubmit={handleEditSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                    {editErrors.name && (
                      <p className="mt-1 text-xs text-red-600">{editErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#001254]"
                    />
                    {editErrors.email && (
                      <p className="mt-1 text-xs text-red-600">{editErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      New Password <span className="text-slate-400 font-normal text-xs">(Leave blank to keep current)</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showEditPassword ? 'text' : 'password'}
                        value={editPassword}
                        onChange={(e) => setEditPassword(e.target.value)}
                        placeholder="Min 6 characters to change password"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#001254]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowEditPassword(!showEditPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                        tabIndex={-1}
                      >
                        {showEditPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {editErrors.password && (
                      <p className="mt-1 text-xs text-red-600">{editErrors.password}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-500 mb-1">
                      Role (Read-only)
                    </label>
                    <input
                      type="text"
                      value={editingAdmin.role}
                      disabled
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-100 text-sm text-slate-500 cursor-not-allowed"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-3">
                    <button
                      type="button"
                      onClick={() => setEditingAdmin(null)}
                      className="px-4 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={updateAdminMutation.isPending}
                      className="px-5 py-2.5 bg-[#001254] hover:bg-[#000c3b] disabled:bg-slate-300 text-white rounded-xl text-sm font-semibold transition-all shadow-sm shadow-[#001254]/20 flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                    >
                      {updateAdminMutation.isPending ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Saving...
                        </>
                      ) : (
                        'Save Changes'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* DELETE CONFIRMATION MODAL */}
          {deletingAdmin && (
            <div className="fixed inset-0 bg-slate-900/40 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-md w-full p-6">
                <div className="flex items-center gap-3 mb-4 text-red-600">
                  <AlertTriangle className="w-6 h-6 shrink-0" />
                  <h3 className="text-lg font-bold text-slate-900">
                    Delete Administrator
                  </h3>
                </div>

                <p className="text-sm text-slate-600 mb-6">
                  Are you sure you want to delete administrator{' '}
                  <strong className="text-slate-900">{deletingAdmin.name}</strong> ({deletingAdmin.email})? This action cannot be undone.
                </p>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setDeletingAdmin(null)}
                    className="px-4 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteConfirm}
                    disabled={deleteAdminMutation.isPending}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {deleteAdminMutation.isPending ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Deleting...
                      </>
                    ) : (
                      'Confirm Delete'
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </AuthGuard>
  );
}
