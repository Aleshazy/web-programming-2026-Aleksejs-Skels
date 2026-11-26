import type { Project } from './types';

export interface FormValues {
  title: string;
  description: string;
  category: string;
  dueDate: string;
  progress: string;
}

export type FieldName = keyof FormValues;
export type FormErrors = Partial<Record<FieldName, string>>;

export const EMPTY_FORM: FormValues = {
  title: '',
  description: '',
  category: '',
  dueDate: '',
  progress: '',
};

export type ValidationResult =
  | { ok: true; project: Project }
  | { ok: false; errors: FormErrors };

const VALID_CATEGORIES = ['Frontend', 'API', 'JavaScript', 'Other'];

export function validate(values: FormValues): ValidationResult {
  const errors: FormErrors = {};

  const title = values.title.trim();
  if (title.length < 3) {
    errors.title = 'Minimum 3 characters';
  }

  const description = values.description.trim();
  if (description.length < 10) {
    errors.description = 'Minimum 10 characters';
  } else if (description.length > 200) {
    errors.description = 'Maximum 200 characters';
  }

  if (!VALID_CATEGORIES.includes(values.category)) {
    errors.category = 'Please select a valid category';
  }

  if (!values.dueDate) {
    errors.dueDate = 'Please specify a date';
  }

  const progressNum = parseInt(values.progress, 10);
  if (
    values.progress.trim() === '' ||
    isNaN(progressNum) ||
    !Number.isInteger(progressNum) ||
    progressNum < 0 ||
    progressNum > 100
  ) {
    errors.progress = 'Must be an integer between 0 and 100';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const project: Project = {
    id: crypto.randomUUID(),
    title: title,
    description: description,
    category: values.category as Project['category'],
    status: progressNum === 100 ? 'done' : 'active',
    dueDate: values.dueDate,
    progress: progressNum,
  };

  return { ok: true, project };
}