export interface DemoRequest {
  directorName: string;
  schoolName: string;
  phone: string;
  email: string;
  packageType: 'website' | 'erp' | 'complete';
}

export type PageId = 'home' | 'erp' | 'contact';

export interface StudentStats {
  class: string;
  students: number;
  attendance: number;
}

export interface FeeCollection {
  month: string;
  collected: number;
  pending: number;
}
