export interface Category {
  code: string;
  description: string;
  iconName: string | null;
}

export interface Company {
  code: string;
  numberDocument: string;
  name: string;
  razonSocial: string;
  iconName: string;
  iconExists: boolean;
  iconBase64: string;
  categories: Category[];
}
