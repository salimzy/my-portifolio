'use client';
import { useState } from 'react';
import Sidebar from '../../_components/sidebar';



interface PortfolioFormData {
    title: string;
    slug: string;
    description: string;
    techStack: string[];
    imageUrl: string;
    githubUrl?: string;
    liveUrl?: string;
}

export default function NewProjectPage() {
    const [formData, setFormData] = useState<PortfolioFormData>({
        title: '',
        slug: '',
        description: '',
        techStack: [],
        imageUrl: '',
    });

    const [techInput, setTechInput] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleAddTech = () => {
        if (techInput.trim()) {
            setFormData(prev => ({
                ...prev,
                techStack: [...prev.techStack, techInput.trim()],
            }));
            setTechInput('');
        }
    };

    const handleRemoveTech = (index: number) => {
        setFormData(prev => ({
            ...prev,
            techStack: prev.techStack.filter((_, i) => i !== index),
        }));
    };

    const handleSubmit   = async (e: React.FormEvent) => {
        e.preventDefault();
         const response = await fetch('/api/projects/new', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(formData),
                    });
       if (!response.ok) {
                throw new Error('failed to create project ');
            }

            alert('project created successful!');
        // TODO: Send formData to your API
    };

    return (
        <>
     <Sidebar/>
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Create New Project</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        className="w-full border rounded px-3 py-2"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Slug</label>
                    <input
                        type="text"
                        name="slug"
                        value={formData.slug}
                        onChange={handleChange}
                        required
                        className="w-full border rounded px-3 py-2"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Image URL</label>
                    <input
                        type="url"
                        name="imageUrl"
                        value={formData.imageUrl}
                        onChange={handleChange}
                        required
                        className="w-full border rounded px-3 py-2"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">GitHub URL</label>
                    <input
                        type="url"
                        name="githubUrl"
                        value={formData.githubUrl || ''}
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Live URL</label>
                    <input
                        type="url"
                        name="liveUrl"
                        value={formData.liveUrl || ''}
                        onChange={handleChange}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Tech Stack</label>
                    <div className="flex gap-2 mb-2">
                        <input
                            type="text"
                            value={techInput}
                            onChange={(e) => setTechInput(e.target.value)}
                            placeholder="Add technology"
                            className="flex-1 border rounded px-3 py-2"
                        />
                        <button
                            type="button"
                            onClick={handleAddTech}
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                        >
                            Add
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {formData.techStack.map((tech, index) => (
                            <span key={index} className="bg-gray-200 px-3 py-1 rounded flex items-center gap-2">
                                {tech}
                                <button
                                    type="button"
                                    onClick={() => handleRemoveTech(index)}
                                    className="text-red-500 hover:text-red-700 font-bold"
                                >
                                    ×
                                </button>
                            </span>
                        ))}
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 font-semibold"
                >
                    Create Project
                </button>
            </form>
        </div>   
        </>
    );
}