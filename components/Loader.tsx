'use client';
import { LucideLoader } from 'lucide-react';
import React from 'react';

const Loader = ({ label }: { label: string }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-800">
      <div className="text-center">
        <LucideLoader className="mx-auto mb-4 h-12 w-12 animate-spin text-white" />
        <p className="text-white">{label}</p>
      </div>
    </div>
  );
};

export default Loader;
