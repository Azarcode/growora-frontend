'use client';

import Link from 'next/link';
import { AuthGuard } from '@/components/layout/auth-guard';
import { Sidebar } from '@/components/layout/sidebar';
import { useEmployee, useAdmins, useAdminNotifications } from '@/features/admin/hooks';
import { AdminNotification } from '@/features/admin/api';
import { useAuth } from '@/features/auth/hooks';
import { useServices } from '@/features/services/hooks';
import { useNewsList } from '@/features/news/hooks';
import { useBlogs } from '@/features/blogs/hooks';
import { useConsultations } from '@/features/consultation/hooks';
import { useIndividuals } from '@/features/individuals/hooks';
import { useCompanies } from '@/features/companies/hooks';
import {
  Briefcase,
  Newspaper,
  BookOpen,
  Users,
  Building2,
  ArrowRight,
  Plus,
  Sparkles,
  MessageSquareText,
  Bell,
  Clock,
  User as UserIcon,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { user: storedUser } = useAuth();
  const { data: Employee } = useEmployee();
  const { data: services } = useServices();
  const { data: newsList } = useNewsList();
  const { data: blogs } = useBlogs();
  const { data: admins } = useAdmins();
  const { data: consultations } = useConsultations();
  const { data: individuals } = useIndividuals();
  const { data: companies } = useCompanies();
  const { data: notificationsData } = useAdminNotifications();

  const adminName = Employee?.name || storedUser?.name || 'Admin';

  const stats = [
    {
      title: 'Quick Enquiries',
      count: consultations?.length ?? 0,
      href: '/admin/enquiries',
      icon: MessageSquareText,
      description: 'Consultation & setup requests',
      buttonText: 'View Enquiries',
    },
    {
      title: 'Personal Accounts',
      count: individuals?.length ?? 0,
      href: '/admin/individual',
      icon: Users,
      description: 'Verified individual accounts',
      buttonText: 'View Personal',
    },
    {
      title: 'Registered Companies',
      count: companies?.length ?? 0,
      href: '/admin/company',
      icon: Building2,
      description: 'Corporate business portals',
      buttonText: 'View Companies',
    },
    {
      title: 'Active Services',
      count: services?.length ?? 0,
      href: '/admin/services',
      icon: Briefcase,
      description: 'Customer-facing service offerings',
      buttonText: 'Manage Services',
    },
    {
      title: 'News & Announcements',
      count: newsList?.length ?? 0,
      href: '/admin/news',
      icon: Newspaper,
      description: 'Public updates and bulletins',
      buttonText: 'Manage News',
    },
    {
      title: 'Published Blogs',
      count: blogs?.length ?? 0,
      href: '/admin/blogs',
      icon: BookOpen,
      description: 'Articles and industry insights',
      buttonText: 'Manage Blogs',
    },
    {
      title: 'Admin Members',
      count: admins?.length ?? 1,
      href: '/admin/settings',
      icon: Users,
      description: 'Authorized workspace admins',
      buttonText: 'Manage Admins',
    },
  ];

  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col md:flex-row bg-white">
        <Sidebar />

        <main className="flex-1 p-6 md:p-10 max-w-7xl w-full">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-[#001254] via-[#0b2476] to-[#001254] rounded-2xl p-6 sm:p-8 text-white shadow-lg shadow-blue-950/10 relative overflow-hidden">
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-blue-100 backdrop-blur-xs mb-3 border border-white/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Growora Admin Portal</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Welcome back, {adminName}
              </h1>
              <p className="mt-2 text-sm text-blue-100/90 leading-relaxed">
                Here is an overview of your organization platform. Use the quick links below to manage your services, news broadcasts, and blog articles.
              </p>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
              Platform Overview
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.title}
                    className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs hover:border-[#001254]/40 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                          {stat.title}
                        </span>
                        <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#001254] flex items-center justify-center">
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                      </div>
                      <div className="text-3xl font-bold text-slate-900 tracking-tight">
                        {stat.count}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        {stat.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100">
                      <Link
                        href={stat.href}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#001254] hover:text-[#0b2476] group cursor-pointer"
                      >
                        <span>{stat.buttonText}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-10">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
              Quick Shortcuts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/admin/services"
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50/40 hover:bg-white hover:border-[#001254]/30 hover:shadow-md transition-all group cursor-pointer flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-[#001254] flex items-center justify-center group-hover:bg-[#001254] group-hover:text-white transition-colors shadow-xs">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#001254] transition-colors">
                    Add New Service
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Upload image & service offerings
                  </p>
                </div>
              </Link>

              <Link
                href="/admin/news"
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50/40 hover:bg-white hover:border-[#001254]/30 hover:shadow-md transition-all group cursor-pointer flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-[#001254] flex items-center justify-center group-hover:bg-[#001254] group-hover:text-white transition-colors shadow-xs">
                  <Newspaper className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#001254] transition-colors">
                    Publish News
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Announce latest updates
                  </p>
                </div>
              </Link>

              <Link
                href="/admin/blogs"
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50/40 hover:bg-white hover:border-[#001254]/30 hover:shadow-md transition-all group cursor-pointer flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-[#001254] flex items-center justify-center group-hover:bg-[#001254] group-hover:text-white transition-colors shadow-xs">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#001254] transition-colors">
                    Write Blog Post
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Draft with rich description modal
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* Recent Registrations & Notifications Feed */}
          <div className="mt-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Recent Account Registrations
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-100 text-[#001254]">
                  Past 7 Days
                </span>
              </div>
              {notificationsData?.unreadCount ? (
                <span className="text-xs font-semibold text-red-600 bg-red-50 px-2.5 py-0.5 rounded-full">
                  {notificationsData.unreadCount} unread
                </span>
              ) : null}
            </div>

            {notificationsData?.notifications && notificationsData.notifications.length > 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs divide-y divide-slate-100 overflow-hidden">
                {notificationsData.notifications.slice(0, 5).map((item: AdminNotification) => {
                  const isCompany = item.type === 'COMPANY_CREATED' || item.accountType === 'company';
                  return (
                    <div
                      key={item.id}
                      className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                    >
                      <div className="flex items-start sm:items-center gap-3.5">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            isCompany
                              ? 'bg-purple-100 text-purple-700'
                              : 'bg-blue-100 text-[#001254]'
                          }`}
                        >
                          {isCompany ? (
                            <Building2 className="w-5 h-5" />
                          ) : (
                            <UserIcon className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-900">
                              {item.title}
                            </span>
                            {!item.read && (
                              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5 font-medium">
                            <span className="text-slate-900 font-semibold">{item.name}</span>
                            {' • '}
                            <span>{item.email}</span>
                            {item.phone ? ` • ${item.phone}` : ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                        <div className="flex items-center gap-1 text-xs text-slate-400">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <Link
                          href={item.link}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#001254] bg-blue-50 hover:bg-blue-100 transition-colors"
                        >
                          <span>Manage</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-slate-50/60 rounded-2xl border border-dashed border-slate-200 p-8 text-center flex flex-col items-center justify-center">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-400 flex items-center justify-center mb-2.5 shadow-xs">
                  <Bell className="w-5 h-5 stroke-[1.5]" />
                </div>
                <p className="text-xs font-semibold text-slate-700">No account registrations yet</p>
                <p className="text-[11px] text-slate-500 mt-0.5 max-w-sm">
                  New personal and corporate registrations will be notified in real-time and retained for 7 days.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
