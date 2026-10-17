import { z } from 'zod';

export const individualRegistrationSchema = z
  .object({
    name: z.string().min(2, 'Full name must be at least 2 characters'),
    phone: z
      .string()
      .min(7, 'Phone number must be at least 7 characters')
      .max(20, 'Phone number cannot exceed 20 characters'),
    email: z.string().email('Please enter a valid email address'),
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .max(100, 'Password is too long'),
    confirmPassword: z.string().min(6, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type IndividualRegistrationInput = z.infer<typeof individualRegistrationSchema>;

export const verifyIndividualOtpSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  otp: z
    .string()
    .length(4, 'OTP must be exactly 4 digits')
    .regex(/^\d{4}$/, 'OTP must contain numbers only'),
});

export type VerifyIndividualOtpInput = z.infer<typeof verifyIndividualOtpSchema>;

export const individualLoginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type IndividualLoginInput = z.infer<typeof individualLoginSchema>;

export const updateIndividualEmployeeSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').optional(),
  phone: z.string().min(7, 'Invalid phone number').optional(),
});

export type UpdateIndividualEmployeeInput = z.infer<typeof updateIndividualEmployeeSchema>;

export const adminUpdateIndividualSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').optional(),
  phone: z.string().min(7, 'Invalid phone number').optional(),
  email: z.string().email('Invalid email address').optional(),
  isVerified: z.boolean().optional(),
});

export type AdminUpdateIndividualInput = z.infer<typeof adminUpdateIndividualSchema>;
