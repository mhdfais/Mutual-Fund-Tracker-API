import * as yup from "yup";

export const registerSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(3, "name be at least 3 characters")
    .required("name is required"),
  email: yup
    .string()
    .trim()
    .email("invalid email")
    .required("email is required"),
  password: yup
    .string()
    .trim()
    .min(8, "password must be at least 8 characters")
    .matches(/[A-Z]/, "password must contain at least one uppercase letter")
    .matches(/[a-z]/, "password must contain at least one lowercase letter")
    .matches(/[0-9]/, "password must contain at least one number")
    .matches(
      /[^A-Za-z0-9]/,
      "password must contain at least one special character"
    )
    .required("password is requried"),
});

export const portfolioSchema = yup.object({
  schemeCode: yup
    .number()
    .typeError("scheme code must be a number")
    .required("scheme code is required"),

  units: yup
    .number()
    .typeError("units must be a number")
    .required("units are required")
    .positive("units must be a positive number"),

  purchaseNav: yup
    .number()
    .typeError("purchase NAV must be a number")
    .positive("purchase NAV must be positive"),
});
