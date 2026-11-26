import { useState, type SubmitEvent } from 'react';
import type { Project } from '../types';
import { validate, EMPTY_FORM, type FormValues, type FormErrors, type FieldName } from '../validation';

interface AddProjectFormProps {
  disabled: boolean;
  onAdd: (project: Project) => void;
}

const CATEGORIES = ['Frontend', 'API', 'JavaScript', 'Other'] as const;

function AddProjectForm({ disabled, onAdd }: AddProjectFormProps) {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState('');

  function update(name: FieldName, value: string): void {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();
    setMessage('');

    const result = validate(values);

    if (result.ok) {
      onAdd(result.project);
      setValues(EMPTY_FORM);
      setErrors({});
      setMessage(`"${result.project.title}" added.`);
    } else {
      setErrors(result.errors);
    }
  }

  const charCount = values.description.length;
  const isOverLimit = charCount > 200;

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-2xl mx-auto bg-white p-6 rounded-2xl border border-line shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-ink mb-1" htmlFor="projTitle">
            Title
          </label>
          <input
            id="projTitle"
            name="title"
            type="text"
            value={values.title}
            onChange={(event) => update('title', event.target.value)}
            aria-invalid={errors.title !== undefined}
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${
              errors.title ? 'border-brand-red' : 'border-line focus:border-primary'
            }`}
            disabled={disabled}
          />
          {errors.title && <span className="error-msg">{errors.title}</span>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-ink mb-1" htmlFor="projCat">
            Category
          </label>
          <select
            id="projCat"
            name="category"
            value={values.category}
            onChange={(event) => update('category', event.target.value)}
            aria-invalid={errors.category !== undefined}
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${
              errors.category ? 'border-brand-red' : 'border-line focus:border-primary'
            }`}
            disabled={disabled}
          >
            <option value="">Choose…</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && <span className="error-msg">{errors.category}</span>}
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-ink mb-1" htmlFor="projDesc">
          Description
        </label>
        <textarea
          id="projDesc"
          name="description"
          rows={3}
          value={values.description}
          onChange={(event) => update('description', event.target.value)}
          aria-invalid={errors.description !== undefined}
          className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${
            errors.description ? 'border-brand-red' : 'border-line focus:border-primary'
          }`}
          disabled={disabled}
        />
        <div className="flex justify-between mt-1">
          {errors.description && <span className="error-msg">{errors.description}</span>}
          <span className={`text-xs ${isOverLimit ? 'text-brand-red' : 'text-muted'}`}>
            {charCount}/200
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-semibold text-ink mb-1" htmlFor="projDate">
            Due Date
          </label>
          <input
            id="projDate"
            name="dueDate"
            type="date"
            value={values.dueDate}
            onChange={(event) => update('dueDate', event.target.value)}
            aria-invalid={errors.dueDate !== undefined}
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${
              errors.dueDate ? 'border-brand-red' : 'border-line focus:border-primary'
            }`}
            disabled={disabled}
          />
          {errors.dueDate && <span className="error-msg">{errors.dueDate}</span>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-ink mb-1" htmlFor="projProg">
            Progress (%)
          </label>
          <input
            id="projProg"
            name="progress"
            type="number"
            min="0"
            max="100"
            value={values.progress}
            onChange={(event) => update('progress', event.target.value)}
            aria-invalid={errors.progress !== undefined}
            className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${
              errors.progress ? 'border-brand-red' : 'border-line focus:border-primary'
            }`}
            disabled={disabled}
          />
          {errors.progress && <span className="error-msg">{errors.progress}</span>}
        </div>
      </div>

      <button
        type="submit"
        disabled={disabled}
        className="w-full md:w-auto inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-6 text-sm font-bold text-white shadow-[0_12px_24px_rgba(109,93,252,0.24)] transition hover:-translate-y-px hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Add Project
      </button>

      {message && (
        <p role="status" className="mt-4 text-sm text-brand-green">
          {message}
        </p>
      )}
    </form>
  );
}

export default AddProjectForm;