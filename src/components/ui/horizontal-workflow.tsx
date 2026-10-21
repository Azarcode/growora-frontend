'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  UserPlus,
  LayoutDashboard,
  UploadCloud,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Sparkles,
  FileUp,
  Lock,
  Check,
  ExternalLink,
} from 'lucide-react';

interface Step {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  tag: string;
  ctaText: string;
  ctaHref: string;
}

const STEPS: Step[] = [
  {
    id: 'account',
    stepNumber: '01',
    title: 'Create Your Account',
    subtitle: 'Takes less than 60 seconds',
    tag: 'Quick Onboarding',
    ctaText: 'Start Free Registration',
    ctaHref: '/register',
  },
  {
    id: 'dashboard',
    stepNumber: '02',
    title: 'Access Your Own Dashboard',
    subtitle: 'Real-time document tracking & verification',
    tag: 'Document Hub',
    ctaText: 'Explore Client Portal',
    ctaHref: '/personal/dashboard',
  },
  {
    id: 'documents',
    stepNumber: '03',
    title: 'Upload Documents Horizontally',
    subtitle: 'Drag, drop & instant documents',
    tag: 'Encrypted Digital Vault',
    ctaText: 'Access Document Vault',
    ctaHref: '/personal/documents',
  },
];

export function HorizontalWorkflow() {
  const [activeTab, setActiveTab] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  // Auto-advance timer every 6.5 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = 65; // update every 65ms
    const totalDuration = 6500;
    const increment = (interval / totalDuration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveTab((cur) => (cur + 1) % STEPS.length);
          return 0;
        }
        return prev + increment;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [isAutoPlaying, activeTab]);

  const handleSelectTab = (index: number) => {
    setActiveTab(index);
    setProgress(0);
  };

  const handlePrev = () => {
    setActiveTab((prev) => (prev === 0 ? STEPS.length - 1 : prev - 1));
    setProgress(0);
  };

  const handleNext = () => {
    setActiveTab((prev) => (prev + 1) % STEPS.length);
    setProgress(0);
  };

  return (
    <section
      className="relative w-full bg-gradient-to-b from-white via-slate-50/70 to-slate-100/50 py-8 sm:py-14 lg:py-20 border-t border-slate-200/70 overflow-hidden"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Background ambient lighting subtle effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-blue-100/40 via-indigo-100/20 to-transparent blur-3xl pointer-events-none rounded-full" />

      <div className="w-full max-w-[1550px] mx-auto px-3.5 sm:px-6 lg:px-12 xl:px-16 relative z-10">
        {/* ── Section Header ── */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#001254] text-[11px] sm:text-xs font-semibold uppercase tracking-wider mb-2.5 sm:mb-3.5 shadow-xs">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-600 animate-pulse" />
            <span>Fully Digitized Process</span>
          </div>

          <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-[#001254] tracking-tight leading-tight">
            Seamless Setup in 3 Simple Digital Steps
          </h2>

          <p className="text-xs sm:text-base text-slate-600 mt-2 sm:mt-3 font-normal max-w-2xl mx-auto leading-relaxed">
            From initial registration to holding your official UAE trade license — manage your business setup, client dashboard, and documents completely online.
          </p>
        </div>

        {/* ── Main Layout: Left Steps & Controls | Right Theme-Colored Screen ── */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-900/5 p-3.5 sm:p-6 lg:p-10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-center">
            
            {/* ── LEFT COLUMN: Step Selector, Prev/Next buttons & Actions ── */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              {/* Top controls: Counter & Prev/Next buttons */}
              <div className="flex items-center justify-between pb-2.5 sm:pb-3 mb-3 sm:mb-4 border-b border-slate-100">
                <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#001254]">
                  <span className="w-2 h-2 rounded-full bg-[#001254] animate-ping" />
                  Step {STEPS[activeTab].stepNumber} of 03
                </div>

                {/* Previous & Next Buttons */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handlePrev}
                    aria-label="Previous Step"
                    className="p-1.5 sm:p-2 rounded-lg border border-slate-200 hover:border-[#001254] text-slate-600 hover:text-[#001254] hover:bg-blue-50 transition-colors cursor-pointer"
                    title="Previous Step"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <span className="text-[11px] sm:text-xs font-mono font-medium text-slate-400 px-1">
                    {activeTab + 1}/3
                  </span>
                  <button
                    onClick={handleNext}
                    aria-label="Next Step"
                    className="p-1.5 sm:p-2 rounded-lg border border-slate-200 hover:border-[#001254] text-slate-600 hover:text-[#001254] hover:bg-blue-50 transition-colors cursor-pointer"
                    title="Next Step"
                  >
                    <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>

              {/* Stacked Step Buttons on the Left */}
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                {STEPS.map((step, idx) => {
                  const isActive = activeTab === idx;
                  const isCompleted = activeTab > idx;

                  return (
                    <button
                      key={step.id}
                      onClick={() => handleSelectTab(idx)}
                      className={`w-full text-left rounded-xl sm:rounded-2xl p-3 sm:p-4 transition-all duration-300 border cursor-pointer relative overflow-hidden group ${
                        isActive
                          ? 'bg-blue-50/70 border-[#001254] shadow-md shadow-blue-900/10 ring-1 ring-[#001254]/30'
                          : 'bg-white hover:bg-slate-50/80 border-slate-200/90 hover:border-slate-300'
                      }`}
                    >
                      {/* Active step progress indicator line running on top of active card */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-transparent">
                        {isActive && (
                          <div
                            className="h-full bg-gradient-to-r from-[#001254] via-blue-600 to-indigo-600 transition-all duration-75"
                            style={{ width: `${progress}%` }}
                          />
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5 sm:gap-3">
                          <span
                            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 transition-all ${
                              isActive
                                ? 'bg-[#001254] text-white shadow-md shadow-blue-950/20 scale-105'
                                : isCompleted
                                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                                : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 stroke-[3]" />
                            ) : idx === 0 ? (
                              <UserPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            ) : idx === 1 ? (
                              <LayoutDashboard className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            ) : (
                              <UploadCloud className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            )}
                          </span>

                          <div>
                            <div className="flex items-center gap-1.5 sm:gap-2">
                              <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-blue-600">
                                Step {step.stepNumber}
                              </span>
                              <span className="text-[9px] sm:text-[10px] text-slate-400">•</span>
                              <span className="text-[9px] sm:text-[10px] text-slate-500 font-medium">
                                {step.tag}
                              </span>
                            </div>
                            <h3
                              className={`text-xs sm:text-base font-bold leading-tight transition-colors ${
                                isActive ? 'text-[#001254]' : 'text-slate-800'
                              }`}
                            >
                              {step.title}
                            </h3>
                          </div>
                        </div>

                        <span
                          className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                            isActive
                              ? 'text-[#001254] bg-blue-100/70 translate-x-0.5'
                              : 'text-slate-400 group-hover:text-slate-600'
                          }`}
                        >
                          <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </span>
                      </div>

                      <p className="text-[11px] sm:text-xs text-slate-500 mt-1.5 pl-10.5 sm:pl-12 leading-relaxed">
                        {step.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* CTA Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                <Link
                  href={STEPS[activeTab].ctaHref}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#001254] hover:bg-[#000c3b] text-white text-xs sm:text-sm font-semibold shadow-md shadow-blue-950/20 hover:shadow-lg transition-all text-center"
                >
                  <span>{STEPS[activeTab].ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 text-xs sm:text-sm font-medium transition-all text-center"
                >
                  <span>Free Consultation</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </Link>
              </div>

              {/* Security reassurance */}
              <div className="mt-3.5 sm:mt-4 pt-2.5 sm:pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[10px] sm:text-[11px] text-slate-500">
                <Lock className="w-3 h-3 text-emerald-600 shrink-0" />
                <span>100% Encrypted &amp; Authorized UAE Government PRO Standards</span>
              </div>
            </div>

            {/* ── RIGHT COLUMN: Theme-Colored Screen (#001254 Theme Color) ── */}
            <div className="lg:col-span-7">
              {/* Screen outer frame in brand theme color */}
              <div className="bg-[#001254] rounded-xl sm:rounded-3xl p-1 sm:p-2.5 shadow-xl sm:shadow-2xl shadow-[#001254]/40 border-2 border-[#0c2a8f]">
                {/* Browser window top bar in dark theme */}
                <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 bg-[#000d3d] rounded-t-lg sm:rounded-t-2xl border-b border-blue-900/60 text-xs">
                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-rose-500/90 inline-block" />
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-500/90 inline-block" />
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500/90 inline-block" />
                  </div>
                  <div className="bg-[#001557] text-blue-200 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-mono flex items-center gap-1.5 border border-blue-700/50 max-w-[200px] sm:max-w-[240px] truncate">
                    <Lock className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-400 shrink-0" />
                    <span className="truncate">groworauae.com{STEPS[activeTab].ctaHref}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-blue-300 text-[10px] shrink-0">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="hidden md:inline font-medium">Encrypted</span>
                  </div>
                </div>

                {/* Theme-colored inner viewport */}
                <div className="p-2 sm:p-5 lg:p-7 bg-gradient-to-br from-[#001254] via-[#00196e] to-[#000d3d] rounded-b-lg sm:rounded-b-2xl min-h-[300px] sm:min-h-[400px] flex items-center justify-center relative overflow-hidden text-white">
                  {/* Glowing ambient radial light inside the theme screen */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

                  {/* Subtle grid pattern */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

                  {/* STEP 1: CREATE ACCOUNT MOCKUP (Theme-colored) */}
                  {activeTab === 0 && (
                    <div className="w-full max-w-md bg-[#001c7d]/90 backdrop-blur-md rounded-xl sm:rounded-2xl border border-blue-400/30 p-3.5 sm:p-5 lg:p-6 shadow-2xl relative z-10 animate-in fade-in zoom-in-95 duration-300">
                      <div className="flex items-center justify-between border-b border-blue-400/20 pb-2.5 sm:pb-3.5 mb-3 sm:mb-4">
                        <div className="flex items-center gap-2 sm:gap-2.5">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
                            G
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">
                              Growora Registration
                            </h4>
                            <p className="text-[10px] sm:text-[11px] text-blue-200">
                              UAE Setup Portal
                            </p>
                          </div>
                        </div>
                        <span className="text-[9px] sm:text-[10px] bg-emerald-500/20 text-emerald-300 font-semibold px-2 py-0.5 rounded-full border border-emerald-400/40">
                          Fast Track
                        </span>
                      </div>

                      {/* Mock form inputs in theme mode */}
                      <div className="space-y-2.5 sm:space-y-3 text-xs">
                        <div>
                          <label className="text-[10px] sm:text-[11px] text-blue-100 font-medium block mb-1">
                            Full Legal Name
                          </label>
                          <div className="bg-[#000f45] border border-blue-400/40 rounded-lg px-2.5 sm:px-3 py-1.5 sm:py-2 text-white flex items-center justify-between text-xs">
                            <span className="font-mono text-emerald-300">
                              Alexander Vance
                            </span>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] sm:text-[11px] text-blue-100 font-medium block mb-1">
                            Business Email
                          </label>
                          <div className="bg-[#000f45] border border-blue-400/40 rounded-lg px-2.5 sm:px-3 py-1.5 sm:py-2 text-white flex items-center justify-between text-xs">
                            <span className="font-mono text-blue-100 truncate pr-2">
                              alexander@vancegroup.ae
                            </span>
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] sm:text-[11px] text-blue-100 font-medium block mb-1">
                            Setup Jurisdiction
                          </label>
                          <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                            <div className="p-1.5 sm:p-2 bg-[#001047] border border-blue-400 rounded-lg text-center cursor-default shadow-xs">
                              <span className="text-[11px] sm:text-xs font-bold text-white block">
                                Mainland LLC
                              </span>
                              <span className="text-[9px] sm:text-[10px] text-blue-200">
                                Abu Dhabi / Dubai
                              </span>
                            </div>
                            <div className="p-1.5 sm:p-2 bg-[#000f45]/70 border border-blue-400/20 rounded-lg text-center text-blue-300/70">
                              <span className="text-[11px] sm:text-xs font-semibold block">
                                Free Zone
                              </span>
                              <span className="text-[9px] sm:text-[10px]">100% Tax Relief</span>
                            </div>
                          </div>
                        </div>

                        {/* Success confirmation inside mockup */}
                        <div className="mt-3 sm:mt-4 p-2 sm:p-2.5 rounded-lg sm:rounded-xl bg-emerald-950/80 border border-emerald-400/50 flex items-center gap-2 sm:gap-2.5 text-emerald-300 text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                          <div>
                            <p className="font-bold text-[10px] sm:text-[11px]">
                              Account Created Successfully
                            </p>
                            <p className="text-[9px] sm:text-[10px] text-emerald-200/90">
                              Welcome to Growora Business Hub
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: OWN DASHBOARD MOCKUP (Theme-colored, Document Focused) */}
                  {activeTab === 1 && (
                    <div className="w-full max-w-lg bg-[#001c7d]/90 backdrop-blur-md rounded-xl sm:rounded-2xl border border-blue-400/30 p-3.5 sm:p-5 lg:p-6 shadow-2xl relative z-10 animate-in fade-in zoom-in-95 duration-300">
                      {/* Dashboard top bar */}
                      <div className="flex items-center justify-between border-b border-blue-400/20 pb-2.5 sm:pb-3 mb-3 sm:mb-4">
                        <div className="flex items-center gap-2 sm:gap-2.5">
                          <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-blue-500/30 border border-blue-300/50 flex items-center justify-center text-white font-bold text-xs">
                            AV
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-white">
                              Alexander Vance
                            </h4>
                            <p className="text-[9px] sm:text-[10px] text-blue-200">
                              Application ID: #GRO-98241
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-400/40">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                          In Progress (85%)
                        </span>
                      </div>

                      {/* Stat summary cards - Document status */}
                      <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mb-3 sm:mb-4 text-center">
                        <div className="bg-[#000f45] p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl border border-blue-400/30">
                          <span className="text-[9px] sm:text-[10px] text-blue-200 block truncate">
                            Submitted
                          </span>
                          <span className="text-[10px] sm:text-xs font-bold text-white">
                            4 of 4
                          </span>
                        </div>
                        <div className="bg-[#000f45] p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl border border-blue-400/30">
                          <span className="text-[9px] sm:text-[10px] text-blue-200 block truncate">
                            Status
                          </span>
                          <span className="text-[10px] sm:text-xs font-bold text-emerald-400">
                            Verified ✓
                          </span>
                        </div>
                        <div className="bg-[#000f45] p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl border border-blue-400/30">
                          <span className="text-[9px] sm:text-[10px] text-blue-200 block truncate">
                            License
                          </span>
                          <span className="text-[10px] sm:text-xs font-bold text-blue-200">
                            Ready
                          </span>
                        </div>
                      </div>

                      {/* Live Horizontal Document Pipeline */}
                      <div className="bg-[#000f45] rounded-lg sm:rounded-xl p-2.5 sm:p-3.5 border border-blue-400/30">
                        <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-bold text-blue-100 mb-2">
                          <span>Document Approval Pipeline</span>
                          <span className="text-emerald-400 font-mono text-[9px] sm:text-[10px]">All Verified</span>
                        </div>

                        {/* Horizontal step line */}
                        <div className="relative flex items-center justify-between mt-2.5 px-1 sm:px-2">
                          <div className="absolute top-1/2 left-3 right-3 -translate-y-1/2 h-1 bg-blue-900 rounded-full">
                            <div className="h-full bg-emerald-500 rounded-full w-full" />
                          </div>

                          <div className="relative z-10 flex flex-col items-center">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[9px] sm:text-[10px] font-bold shadow-sm">
                              ✓
                            </div>
                            <span className="text-[8px] sm:text-[9px] text-blue-100 mt-1">
                              Passport
                            </span>
                          </div>

                          <div className="relative z-10 flex flex-col items-center">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[9px] sm:text-[10px] font-bold shadow-sm">
                              ✓
                            </div>
                            <span className="text-[8px] sm:text-[9px] text-blue-100 mt-1">
                              Trade Name
                            </span>
                          </div>

                          <div className="relative z-10 flex flex-col items-center">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[9px] sm:text-[10px] font-bold shadow-sm">
                              ✓
                            </div>
                            <span className="text-[8px] sm:text-[9px] text-blue-100 mt-1">
                              Signed MOA
                            </span>
                          </div>

                          <div className="relative z-10 flex flex-col items-center">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-[9px] sm:text-[10px] font-bold ring-2 sm:ring-4 ring-blue-400/30 animate-pulse">
                              ⬇
                            </div>
                            <span className="text-[8px] sm:text-[9px] text-blue-200 font-bold mt-1">
                              License
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Quick action bar */}
                      <div className="mt-2.5 sm:mt-3.5 flex items-center justify-between text-[10px] sm:text-[11px] text-blue-200 px-1">
                        <span className="flex items-center gap-1.5 text-emerald-400">
                          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400" />
                          PRO Online
                        </span>
                        <Link
                          href="/personal/dashboard"
                          className="text-blue-300 hover:text-white font-semibold flex items-center gap-1"
                        >
                          View Dashboard
                          <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: UPLOAD DOCUMENTS MOCKUP (Theme-colored) */}
                  {activeTab === 2 && (
                    <div className="w-full max-w-lg bg-[#001c7d]/90 backdrop-blur-md rounded-xl sm:rounded-2xl border border-blue-400/30 p-3.5 sm:p-5 lg:p-6 shadow-2xl relative z-10 animate-in fade-in zoom-in-95 duration-300">
                      <div className="flex items-center justify-between border-b border-blue-400/20 pb-2.5 sm:pb-3 mb-3 sm:mb-4">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <FileUp className="w-4 h-4 sm:w-5 sm:h-5 text-blue-300" />
                          <h4 className="text-xs sm:text-sm font-bold text-white">
                            Digital Document Vault
                          </h4>
                        </div>
                        <span className="text-[9px] sm:text-[10px] font-mono bg-blue-500/20 text-blue-200 px-2 py-0.5 rounded border border-blue-400/30">
                          256-bit Encrypted
                        </span>
                      </div>

                      {/* Animated Dropzone Area in Theme Mode */}
                      <div className="border-2 border-dashed border-blue-400/50 hover:border-blue-300 bg-[#000f45]/80 rounded-lg sm:rounded-xl p-2.5 sm:p-4 text-center mb-3 sm:mb-4 transition-all">
                        <UploadCloud className="w-6 h-6 sm:w-8 sm:h-8 text-blue-300 mx-auto mb-1 animate-bounce" />
                        <p className="text-[11px] sm:text-xs font-semibold text-white">
                          Drag &amp; Drop Documents Horizontally
                        </p>
                        <p className="text-[9px] sm:text-[10px] text-blue-200 mt-0.5">
                          Passport, Emirates ID, Visa copies (PDF, JPG, PNG up to 25MB)
                        </p>
                      </div>

                      {/* Uploaded Files horizontal cards */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs mb-2">
                        {/* File 1 */}
                        <div className="bg-[#000f45] border border-blue-400/30 rounded-lg sm:rounded-xl p-2 sm:p-2.5 flex items-center justify-between">
                          <div className="flex items-center gap-2 truncate">
                            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-red-500/30 text-red-300 flex items-center justify-center shrink-0">
                              <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </div>
                            <div className="truncate">
                              <p className="text-[10px] sm:text-[11px] font-medium text-white truncate">
                                Passport_Copy.pdf
                              </p>
                              <span className="text-[8px] sm:text-[9px] text-blue-200">
                                2.4 MB • Verified
                              </span>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[8px] sm:text-[9px] font-semibold text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 px-1.5 py-0.5 rounded-full shrink-0">
                            <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                            Done
                          </span>
                        </div>

                        {/* File 2 */}
                        <div className="bg-[#000f45] border border-blue-400/30 rounded-lg sm:rounded-xl p-2 sm:p-2.5 flex items-center justify-between">
                          <div className="flex items-center gap-2 truncate">
                            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-blue-500/30 text-blue-300 flex items-center justify-center shrink-0">
                              <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </div>
                            <div className="truncate">
                              <p className="text-[10px] sm:text-[11px] font-medium text-white truncate">
                                Emirates_ID.pdf
                              </p>
                              <span className="text-[8px] sm:text-[9px] text-blue-200">
                                1.8 MB • Verified
                              </span>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[8px] sm:text-[9px] font-semibold text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 px-1.5 py-0.5 rounded-full shrink-0">
                            <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                            Done
                          </span>
                        </div>
                      </div>

                      {/* File 3: Upload in progress with live animated progress bar */}
                      <div className="bg-[#000f45] border border-blue-400/30 rounded-lg sm:rounded-xl p-2 sm:p-2.5">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-1.5 sm:gap-2 truncate">
                            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-indigo-500/30 text-indigo-300 flex items-center justify-center shrink-0">
                              <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </div>
                            <span className="text-[10px] sm:text-[11px] font-medium text-white truncate">
                              Trade_Name_Reservation.pdf
                            </span>
                          </div>
                          <span className="text-[9px] sm:text-[10px] font-mono text-emerald-400 flex items-center gap-1 shrink-0">
                            <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                            100%
                          </span>
                        </div>
                        <div className="w-full bg-[#000b2e] rounded-full h-1 sm:h-1.5 overflow-hidden">
                          <div className="bg-gradient-to-r from-blue-400 to-emerald-400 h-full w-full rounded-full" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
