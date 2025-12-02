import { useState } from 'react';
import { Save, Download, FileText, Check } from 'lucide-react';
import type { Candidate } from '../types/auth';

interface ResumeSection {
  id: string;
  title: string;
  content: string;
  order: number;
  enabled: boolean;
}

interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  sections: ResumeSection[];
}

interface ResumeGeneratorProps {
  profile: Candidate;
  onSave?: (data: Partial<Candidate>) => Promise<void>;
  onGeneratePDF?: (templateId: string) => Promise<string>;
  className?: string;
}

const defaultSections: ResumeSection[] = [
  {
    id: 'summary',
    title: 'Professional Summary',
    content: '',
    order: 0,
    enabled: true,
  },
  {
    id: 'experience',
    title: 'Work Experience',
    content: '',
    order: 1,
    enabled: true,
  },
  {
    id: 'education',
    title: 'Education',
    content: '',
    order: 2,
    enabled: true,
  },
  {
    id: 'skills',
    title: 'Skills',
    content: '',
    order: 3,
    enabled: true,
  },
];

const defaultTemplates: ResumeTemplate[] = [
  {
    id: 'professional',
    name: 'Professional',
    description: 'A clean and professional template suitable for any industry.',
    sections: defaultSections,
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'A modern and creative template ideal for design and creative roles.',
    sections: defaultSections,
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'A minimalist template focusing on essential information.',
    sections: defaultSections,
  },
];

const ResumeGenerator = ({
  profile,
  onSave,
  onGeneratePDF,
  className = '',
}: ResumeGeneratorProps) => {
  const [selectedTemplate, setSelectedTemplate] = useState(defaultTemplates[0]);
  const [sections, setSections] = useState(defaultSections);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSectionToggle = (sectionId: string) => {
    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? { ...section, enabled: !section.enabled }
          : section
      )
    );
  };

  const handleSectionOrderChange = (sectionId: string, direction: 'up' | 'down') => {
    setSections((prev) => {
      const index = prev.findIndex((s) => s.id === sectionId);
      if (
        (direction === 'up' && index === 0) ||
        (direction === 'down' && index === prev.length - 1)
      ) {
        return prev;
      }

      const newSections = [...prev];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      [newSections[index], newSections[targetIndex]] = [
        newSections[targetIndex],
        newSections[index],
      ];

      return newSections.map((s, i) => ({ ...s, order: i }));
    });
  };

  const handleGeneratePDF = async () => {
    if (!onGeneratePDF) return;

    setGenerating(true);
    try {
      const pdfUrl = await onGeneratePDF(selectedTemplate.id);
      // Trigger download
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = `${profile.name.replace(/\s+/g, '-')}-resume.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Failed to generate PDF:', error);
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!onSave) return;

    setSaving(true);
    try {
      await onSave({
        ...profile,
        // Add any additional data from the resume generator
      });
    } catch (error) {
      console.error('Failed to save resume:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={`card ${className}`}>
      <div className="border-b border-gray-200 dark:border-gray-700 p-4 sm:px-6">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white">Resume Generator</h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Customize and generate a professional resume from your profile
        </p>
      </div>

      <div className="p-4 sm:p-6 space-y-6">
        {/* Template Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Choose Template
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {defaultTemplates.map((template) => (
              <button
                key={template.id}
                onClick={() => setSelectedTemplate(template)}
                className={`relative p-4 border rounded-lg transition-all ${
                  selectedTemplate.id === template.id
                    ? 'border-primary bg-primary-50 dark:bg-primary-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <FileText className="h-8 w-8 text-gray-400 mb-2" />
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                  {template.name}
                </h3>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {template.description}
                </p>
                {selectedTemplate.id === template.id && (
                  <div className="absolute top-2 right-2">
                    <Check className="h-5 w-5 text-primary" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Sections Management */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Customize Sections
          </label>
          <div className="space-y-2">
            {sections.map((section) => (
              <div
                key={section.id}
                className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id={section.id}
                    checked={section.enabled}
                    onChange={() => handleSectionToggle(section.id)}
                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                  />
                  <label
                    htmlFor={section.id}
                    className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    {section.title}
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleSectionOrderChange(section.id, 'up')}
                    className="p-1 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
                    disabled={section.order === 0}
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => handleSectionOrderChange(section.id, 'down')}
                    className="p-1 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
                    disabled={section.order === sections.length - 1}
                  >
                    ↓
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={handleSave}
            disabled={saving}
            className="btn btn-secondary flex items-center justify-center gap-2"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <button
            onClick={handleGeneratePDF}
            disabled={generating}
            className="btn btn-primary flex items-center justify-center gap-2"
          >
            <Download className="h-4 w-4" />
            {generating ? 'Generating...' : 'Generate PDF'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeGenerator;
