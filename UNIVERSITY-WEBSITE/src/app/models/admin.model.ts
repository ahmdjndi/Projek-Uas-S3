// models/admin.model.ts
export interface Admin {
  id: number;
  username: string;
  password?: string;
  nama: string;
  email: string;
  role: 'superadmin' | 'admin_kurikulum' | 'admin_akademik';
  foto?: string;
  lastLogin?: Date;
}
