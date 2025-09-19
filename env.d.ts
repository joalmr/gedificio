interface User {
  id: number;
  email: string;
  nombres: string;
  apellidos: string;
  tipo_usuario: string;
  numero_unidad: string | null;
}

declare namespace App {
  interface Locals {
    isLoggedIn: boolean;
    isAdmin: boolean;
    user?: User;
    userId?: number;
    userType?: string;
  }
}
