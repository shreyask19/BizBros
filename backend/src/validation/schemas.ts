import Joi from 'joi';

export const registerSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'string.empty': 'Email is required'
  }),
  password: Joi.string().min(8).required().messages({
    'string.min': 'Password must be at least 8 characters long',
    'string.empty': 'Password is required'
  }),
  firstName: Joi.string().min(1).required().messages({
    'string.empty': 'First name is required'
  }),
  lastName: Joi.string().min(1).required().messages({
    'string.empty': 'Last name is required'
  }),
  role: Joi.string().valid('student', 'teacher').default('student')
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'string.empty': 'Email is required'
  }),
  password: Joi.string().required().messages({
    'string.empty': 'Password is required'
  })
});

export const projectSchema = Joi.object({
  title: Joi.string().min(1).required(),
  subject: Joi.string().min(1).required(),
  description: Joi.string().allow(''),
  requirements: Joi.string().allow(''),
  dueDate: Joi.date().optional()
});

export const submissionSchema = Joi.object({
  projectId: Joi.number().integer().positive().required(),
  status: Joi.string().valid('pending', 'submitted', 'reviewing', 'approved', 'rejected').default('pending')
});

export const videoSubmissionSchema = Joi.object({
  submissionId: Joi.number().integer().positive().required(),
  videoPath: Joi.string().required(),
  fileSize: Joi.number().integer().min(0).optional(),
  duration: Joi.number().integer().min(0).optional()
});