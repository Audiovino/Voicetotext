
import { z } from 'zod';

// Demo request validation schema
export const demoRequestSchema = z.object({
  nombreCompleto: z.string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres')
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'El nombre solo puede contener letras y espacios'),
  
  emailCorporativo: z.string()
    .email('Email inválido')
    .max(255, 'El email no puede exceder 255 caracteres'),
  
  telefono: z.string()
    .min(8, 'El teléfono debe tener al menos 8 dígitos')
    .max(20, 'El teléfono no puede exceder 20 caracteres')
    .regex(/^[\+]?[0-9\s\-\(\)]+$/, 'Formato de teléfono inválido'),
  
  nombreProyecto: z.string()
    .max(200, 'El nombre del proyecto no puede exceder 200 caracteres')
    .optional(),
  
  tipoProyecto: z.enum(['Residencial', 'Comercial', 'Mixto', 'Otro', ''])
    .optional(),
  
  tipoDemo: z.enum(['Virtual', 'Presencial'])
    .default('Virtual'),
  
  comentarios: z.string()
    .max(1000, 'Los comentarios no pueden exceder 1000 caracteres')
    .optional()
});

export type DemoRequestData = z.infer<typeof demoRequestSchema>;

// Sanitization functions
export const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim();
};

export const sanitizeEmail = (email: string): string => {
  return email.toLowerCase().trim();
};

export const sanitizePhone = (phone: string): string => {
  return phone.replace(/[^\+0-9\s\-\(\)]/g, '').trim();
};
