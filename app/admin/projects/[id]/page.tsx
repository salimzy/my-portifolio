'use client';

import { useState } from 'react';
import Sidebar from '../../_components/sidebar';

export type PortfolioFormData = {
  title: string;
  slug: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
};

type Props = {
  initialData: PortfolioFormData;
  onSubmit: (data: PortfolioFormData) => Promise<void>;
};

export default function PortfolioEditForm({ initialData, onSubmit }: Props) {
  const [form, setForm] = useState<PortfolioFormData>(initialData);
  const [techInput, setTechInput] = useState('');
  const [loading, setLoading] = useState(false);
const [id] =form.slug
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const addTech = () => {
    if (!techInput.trim()) return;
    setForm(prev => ({
      ...prev,
      techStack: [...prev.techStack, techInput.trim()],
    }));
    setTechInput('');
  };

  const removeTech = (tech: string) => {
    setForm(prev => ({
      ...prev,
      techStack: prev.techStack.filter(t => t !== tech),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit(form);
    updatePortfolio(form)
    setLoading(false);
  };
 async function updatePortfolio(data: PortfolioFormData) {
    await fetch('/api/projects/', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  }


  return (
    <>
   <Sidebar/>
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl space-y-6 rounded-2xl bg-white p-6 shadow"
    >
      <h2 className="text-2xl font-semibold">Edit Portfolio</h2>

      {/* Title */}
      <div>
        <label className="block text-sm font-medium">Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          className="mt-1 w-full rounded-lg border p-2"
        />
      </div>

      {/* Slug */}
      <div>
        <label className="block text-sm font-medium">Slug</label>
        <input
          name="slug"
          value={form.slug}
          onChange={handleChange}
          required
          className="mt-1 w-full rounded-lg border p-2"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={4}
          className="mt-1 w-full rounded-lg border p-2"
        />
      </div>

      {/* Image URL */}
      <div>
        <label className="block text-sm font-medium">Image URL</label>
        <input
          name="imageUrl"
          value={form.imageUrl}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border p-2"
        />
      </div>

      {/* Tech Stack */}
      <div>
        <label className="block text-sm font-medium">Tech Stack</label>

        <div className="mt-2 flex gap-2">
          <input
            value={techInput}
            onChange={e => setTechInput(e.target.value)}
            placeholder="e.g. Next.js"
            className="flex-1 rounded-lg border p-2"
          />
          <button
            type="button"
            onClick={addTech}
            className="rounded-lg bg-black px-4 text-white"
          >
            Add
          </button>
        </div>

        <div className="mt-2 flex flex-wrap gap-2">
          {form.techStack.map(tech => (
            <span
              key={tech}
              className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-sm"
            >
              {tech}
              <button
                type="button"
                onClick={() => removeTech(tech)}
                className="text-red-500"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* GitHub URL */}
      <div>
        <label className="block text-sm font-medium">GitHub URL</label>
        <input
          name="githubUrl"
          value={form.githubUrl || ''}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border p-2"
        />
      </div>

      {/* Live URL */}
      <div>
        <label className="block text-sm font-medium">Live URL</label>
        <input
          name="liveUrl"
          value={form.liveUrl || ''}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border p-2"
        />
      </div>

      {/* Submit */}
      <button
        disabled={loading}
        className="rounded-xl bg-black px-6 py-3 text-white disabled:opacity-50"
      >
        {loading ? 'Saving...' : 'Update Portfolio'}
      </button>
    </form>
     </>
  );
}
