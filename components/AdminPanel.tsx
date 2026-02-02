'use client';

import { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import type { JobData } from '@/models/models'; // Fixed import path

interface AdminPanelProps {
  jobData: JobData;
  setJobData: (data: JobData) => void;
}

export default function AdminPanel({ jobData, setJobData }: AdminPanelProps) {
  const [formData, setFormData] = useState<JobData>(jobData);
  const [newResponsibility, setNewResponsibility] = useState('');
  const [newRequirement, setNewRequirement] = useState('');
  const [newSkill, setNewSkill] = useState('');

  const handleSave = () => {
    setJobData(formData);
    alert('Job description updated successfully!');
  };

  // Fixed TypeScript: Specified that field must be a key that holds a string array
  const addItem = (
    field: 'responsibilities' | 'requirements' | 'niceToHave', 
    value: string, 
    setValue: (val: string) => void
  ) => {
    if (!value.trim()) return;
    setFormData(prev => ({
      ...prev,
      [field]: [...(prev[field] as string[]), value.trim()]
    }));
    setValue('');
  };

  const removeItem = (field: 'responsibilities' | 'requirements' | 'niceToHave', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field] as string[]).filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-6">Job Description Editor</h2>

      {/* Basic Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div>
          <label className="block text-sm font-medium mb-1">Job Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Company Name</label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Location</label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Job Type</label>
          <input
            type="text"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* About Section */}
      <div className="mb-8">
        <label className="block text-sm font-medium mb-1">About the Job</label>
        <textarea
          value={formData.about}
          onChange={(e) => setFormData({ ...formData, about: e.target.value })}
          rows={6}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Responsibilities */}
      <div className="mb-8">
        <label className="block text-sm font-medium mb-1">Responsibilities</label>
        <div className="space-y-2 mb-3">
          {formData.responsibilities.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg">
              <span className="text-sm">{item}</span>
              <button onClick={() => removeItem('responsibilities', idx)} className="text-red-500 hover:text-red-700">
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newResponsibility}
            onChange={(e) => setNewResponsibility(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addItem('responsibilities', newResponsibility, setNewResponsibility)}
            placeholder="Add a responsibility..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
          />
          <button onClick={() => addItem('responsibilities', newResponsibility, setNewResponsibility)} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Add
          </button>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end gap-3 pt-6 border-t">
        <button
          onClick={() => setFormData(jobData)}
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          type="button"
        >
          Reset
        </button>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          type="button"
        >
          <CheckCircle size={18} />
          Save Changes
        </button>
      </div>
    </div>
  );
}
