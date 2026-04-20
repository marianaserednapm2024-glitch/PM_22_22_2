export interface ProfileName {
  firstName: string;
  lastName: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
}

export interface Contacts {
  phone: string;
  emailContact: string;
  location: string;
  linkedin: string;
}

// Синхронізовано з resume.ts
export interface EducationItem {
  institution: string;
  period: string;
  degree: string;
  description: string;
}

// Синхронізовано з resume.ts
export interface ExperienceItem {
  company: string;
  location: string;
  period: string;
  position: string;
  description: string;
}

// Синхронізовано з skils.ts
export interface SkillItem {
  name: string;
  value: number;
}

// Синхронізовано з skils.ts
export interface LanguageItem {
  name: string;
  value: number;
}

// Синхронізовано з references.ts — покажи його якщо є інші поля
export interface ReferenceItem {
  name: string;
  position: string;
  address: string;
  tel: string;
  email: string;
}

export interface CvData {
  name:         ProfileName;
  about:        string;
  contacts:     Contacts;
  education:    EducationItem[];
  experience:   ExperienceItem[];
  skills:       SkillItem[];
  languages:    LanguageItem[];
  hobbies:      SkillItem[];
  references:   ReferenceItem[];
  profilePhoto: string;
}
