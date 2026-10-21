'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useServices } from '@/features/services/hooks';
import { Service } from '@/features/services/api';
import {
  Briefcase,
  Search,
  Loader2,
  AlertCircle,
  ExternalLink,
  CheckCircle,
  ArrowRight,
  X,
} from 'lucide-react';

export default function PersonalServicesPage() {
  const { data: services = [], isLoading, error } = useServices();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const filteredServices = services.filter((service) => {
    const query = searchQuery.toLowerCase();
    return (
      service.title.toLowerCase().includes(query) ||
      (service.description && service.description.toLowerCase().includes(query))
    );
  });

  return (
    <div className="p-6 sm:p-10 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#001254] tracking-tight">
            Available Services
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Explore premium Growora business and personal services tailored for you in the
            UAE.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search services..."
            className="w-full pl-10 pr-4 py-2.5 bg-white text-slate-900 rounded-xl text-sm border border-slate-200 focus:border-[#001254] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Services Grid */}
      {isLoading ? (
        <div className="p-16 flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-[#001254] animate-spin mb-3" />
          <p className="text-sm text-slate-500">Loading dynamic services...</p>
        </div>
      ) : error ? (
        <div className="p-8 bg-red-50 rounded-2xl border border-red-200 text-center space-y-2">
          <AlertCircle className="w-8 h-8 text-red-600 mx-auto" />
          <p className="text-sm font-bold text-red-700">Failed to load services catalogue</p>
        </div>
      ) : filteredServices.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center space-y-3 shadow-xs">
          <Briefcase className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No matching services found</h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            Try adjusting your search criteria or explore our complete catalog.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col hover:shadow-md transition-all group"
            >
              {service.imageUrl ? (
                <div className="relative aspect-[3/2] w-full bg-slate-100 overflow-hidden flex items-center justify-center">
                  <Image
                    src={service.imageUrl}
                    alt=""
                    fill
                    aria-hidden="true"
                    className="object-cover blur-xl opacity-30 scale-110 pointer-events-none"
                  />
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain relative z-10 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ) : (
                <div className="aspect-[3/2] w-full bg-gradient-to-br from-[#001254] to-blue-900 flex items-center justify-center text-white/40">
                  <Briefcase className="w-12 h-12 text-blue-200/40" />
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#001254] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {service.description || 'Professional UAE consultation and administrative services.'}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-bold text-[#001254] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                    Available
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Service Details Modal */}
      {selectedService && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-100 overflow-hidden">
            {selectedService.imageUrl && (
              <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden flex items-center justify-center">
                <Image
                  src={selectedService.imageUrl}
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover blur-xl opacity-30 scale-110 pointer-events-none"
                />
                <Image
                  src={selectedService.imageUrl}
                  alt={selectedService.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-contain relative z-10"
                />
              </div>
            )}
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-[#001254]">{selectedService.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Growora Individual Solutions</p>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="text-sm text-slate-600 leading-relaxed space-y-3">
                <p>{selectedService.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-2.5 bg-[#001254] text-white text-xs font-semibold rounded-xl hover:bg-[#001a75] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
