import * as yup from 'yup'

export const registerSchema = yup.object().shape({
  name: yup.string().min(20, 'Name must be at least 20 characters').max(60).required(),
  email: yup.string().email().required(),
  address: yup.string().max(400).required(),
  password: yup.string()
    .min(8).max(16)
    .matches(/[A-Z]/, 'Must contain an uppercase letter')
    .matches(/[^A-Za-z0-9]/, 'Must contain a special character')
    .required(),
})

export const loginSchema = yup.object().shape({
  email: yup.string().email().required(),
  password: yup.string().required()
})
