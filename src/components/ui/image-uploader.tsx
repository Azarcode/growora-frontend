'use client';

import { useState, useRef } from 'react';
import { uploadImageFile } from '@/features/upload/api';
import { ApiError } from '@/lib/api';
import { UploadCloud, Loader2, X, CheckCircle2, AlertCircle } from 'lucide-react';

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  disabled?: boolean;
}

export function ImageUploader({ value, onChange, disabled }: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Please select an image smaller than 5MB.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (PNG, JPG, or WEBP).');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setError(null);
    setIsUploading(true);

    try {
      const response = await uploadImageFile(file);
      onChange(response.url);
    } catch (err: unknown) {
      const msg = err instanceof ApiError 
        ? err.message 
        : 'Could not upload image. Please check your network and try again.';
      setError(msg);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemove = () => {
    onChange('');
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={disabled || isUploading}
        className="hidden"
      />

      {value ? (
        <div className="relative group border border-slate-200 rounded-xl overflow-hidden bg-slate-100 shadow-xs flex items-center justify-center aspect-[16/10] max-h-56">
          {/* Ambient blur */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover blur-xl opacity-30 scale-110 pointer-events-none"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Uploaded Preview"
            className="w-full h-full object-contain relative z-10 rounded-xl"
          />
          <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 bg-emerald-600/90 text-white text-[11px] font-medium px-2 py-0.5 rounded-full shadow-sm">
            <CheckCircle2 className="w-3 h-3" />
            <span>Image uploaded</span>
          </div>
          <div className="absolute inset-0 bg-[#001254]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
            <button
              type="button"
              disabled={disabled || isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-1.5 bg-white text-[#001254] rounded-lg text-xs font-semibold hover:bg-slate-100 transition-colors cursor-pointer shadow"
            >
              Replace Image
            </button>
            <button
              type="button"
              disabled={disabled || isUploading}
              onClick={handleRemove}
              className="px-3.5 py-1.5 bg-red-600 text-white rounded-lg text-xs font-semibold hover:bg-red-700 transition-colors cursor-pointer shadow flex items-center gap-1.5"
            >
              <X className="w-3.5 h-3.5" />
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          onClick={() => {
            if (!disabled && !isUploading) {
              fileInputRef.current?.click();
            }
          }}
          className={`border-2 border-dashed rounded-xl p-7 text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
            disabled || isUploading
              ? 'border-slate-200 bg-slate-50 cursor-not-allowed text-slate-400'
              : 'border-slate-200 hover:border-[#001254] bg-white hover:bg-slate-50/60 text-slate-600 shadow-xs'
          }`}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-2.5 text-slate-700">
              <Loader2 className="w-8 h-8 animate-spin text-[#001254]" />
              <p className="text-sm font-medium">Uploading and processing image...</p>
              <p className="text-xs text-slate-400">This will take just a few seconds</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2.5">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-[#001254] flex items-center justify-center">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div className="text-sm font-semibold text-slate-800">
                Click to upload cover photo
              </div>
              <p className="text-xs text-slate-400">
                PNG, JPG, or WEBP (up to 5MB)
              </p>
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="flex items-center gap-1.5 text-xs text-red-600 font-medium">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
