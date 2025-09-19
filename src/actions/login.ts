import { defineAction } from "astro:actions";
import { z } from "astro:content";
import bcrypt from "bcryptjs";
import usuarios from '../collections/usuarios.json';


export const login = defineAction({
    accept: 'form',
    input: z.object({
        email: z.string().email('Email inválido'),
        password: z.string().min(1, 'La contraseña es requerida')
    }),
    handler: async ({ email, password }, context) => {
        try {


            // Buscar usuario por email
            const usuario = usuarios.find(u => u.email === email && u.activo === true);


            if (!usuario) {
                return {
                    success: false,
                    error: 'Usuario no encontrado o inactivo'
                };
            }

            // Verificar contraseña
            const passwordValida = await bcrypt.compare(password, usuario.password_hash);


            if (!passwordValida) {
                return {
                    success: false,
                    error: 'Credenciales inválidas'
                };
            }

            // Establecer cookie de sesión
            const sessionData = {
                isLoggedIn: true,
                userId: usuario.id,
                userType: usuario.tipo_usuario
            };

            context.cookies.set('session', JSON.stringify(sessionData), {
                httpOnly: false, // Permitir acceso desde el cliente
                secure: false, // true en producción
                sameSite: 'lax',
                path: '/', // Disponible en todas las rutas
                maxAge: 60 * 60 * 24 * 7 // 7 días
            });

            console.log('Login successful, cookie set for user:', usuario.email);

            // Retornar información del usuario (sin la contraseña)
            return {
                success: true,
                user: {
                    id: usuario.id,
                    email: usuario.email,
                    nombres: usuario.nombres,
                    apellidos: usuario.apellidos,
                    tipo_usuario: usuario.tipo_usuario,
                    numero_unidad: usuario.numero_unidad,
                    edificio_id: usuario.edificio_id
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Error en el login'
            };
        }
    }
});