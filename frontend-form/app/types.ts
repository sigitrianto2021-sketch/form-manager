// app/types.ts

export interface Form {
  id: number;
  name: string;
  slug: string;
  description: string;
  created_at: string;
  is_published: boolean;
}

export interface FormField {
  id: number;
  label: string;
  type: string;
  options?: string[]; // Opsional, cuma buat dropdown/radio
  required: boolean;
  order: number;
}