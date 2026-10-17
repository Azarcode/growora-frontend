import { z } from 'zod';

export const VALID_EMIRATES = [
  'Abu Dhabi',
  'Ajman',
  'Dubai',
  'Fujairah',
] as const;

export type ValidEmirate = (typeof VALID_EMIRATES)[number];

export const companyRegistrationSchema = z
  .object({
    name: z.string().min(2, 'Company name must be at least 2 characters'),
    email: z.string().email('Please enter a valid company email address'),
    phone: z
      .string()
      .min(7, 'Phone number must be at least 7 characters')
      .max(20, 'Phone number cannot exceed 20 characters'),
    emirate: z.enum(VALID_EMIRATES, {
      message: 'Please select a valid Emirate',
    }),
    totalEmployees: z.coerce
      .number()
      .int('Must be a whole number')
      .min(1, 'Total employees must be at least 1'),
    address: z.string().optional(),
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

export type CompanyRegistrationInput = z.infer<typeof companyRegistrationSchema>;

export const verifyOtpSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  otp: z
    .string()
    .length(4, 'OTP must be exactly 4 digits')
    .regex(/^\d{4}$/, 'OTP must contain numbers only'),
});

export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;

export const companyLoginSchema = z.object({
  email: z.string().email('Please enter a valid company email address'),
  password: z.string().min(1, 'Password is required'),
});

export type CompanyLoginInput = z.infer<typeof companyLoginSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid registered email address'),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const verifyForgotPasswordOtpSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  otp: z
    .string()
    .length(4, 'OTP must be exactly 4 digits')
    .regex(/^\d{4}$/, 'OTP must contain numbers only'),
});

export type VerifyForgotPasswordOtpInput = z.infer<typeof verifyForgotPasswordOtpSchema>;

export const resetPasswordSchema = z
  .object({
    email: z.string().email('Please enter a valid email address'),
    otp: z
      .string()
      .length(4, 'OTP must be exactly 4 digits')
      .regex(/^\d{4}$/, 'OTP must contain numbers only'),
    newPassword: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(6, 'Please confirm your password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

export const updateCompanySchema = z.object({
  name: z.string().min(2, 'Company name is required').optional(),
  email: z.string().email('Invalid email address').optional(),
  phone: z.string().min(7, 'Invalid phone number').optional(),
  emirate: z.enum(VALID_EMIRATES).optional(),
  totalEmployees: z.coerce.number().min(1).optional(),
  address: z.string().optional(),
  isVerified: z.boolean().optional(),
});

export type UpdateCompanyInput = z.infer<typeof updateCompanySchema>;

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string().min(8, 'New password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your new password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
