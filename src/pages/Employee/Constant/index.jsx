// import * as Yup from "yup";

// export const defaultEmployee = {
//   firstName: "",
//   lastName: "",
//   email: "",
//   role: "",
//   bio: "",
//   cnicImage: null,
//   resume: null,
//   educationalCertificates: [],
//   employeeProfile: {
//     phone: "",
//     department: "",
//     joiningDate: "",
//     address: "",
//     designation: "",
//     emergencyContact: "",
//     salary: "",
//   },
// };

// export const employeeSchema = Yup.object({
//   firstName: Yup.string().required("First name required"),
//   lastName: Yup.string().required("Last name required"),
//   email: Yup.string().email("Invalid email").required("Required"),
//   // role: Yup.string().required("Required"),

//   employeeProfile: Yup.object({
//     phone: Yup.string().required("Phone required"),
//     department: Yup.string().required("Department required"),
//     joiningDate: Yup.date().required("Joining date required"),
//     address: Yup.string(),
//     designation: Yup.string().required("Designation required"),
//     emergencyContact: Yup.string(),
//     salary: Yup.number().typeError("Must be number").integer("Decimal value not allowed").required("Salary required"),
//   }),
// });


import * as Yup from "yup";

const MAX_FILE_SIZE =
  10 * 1024 * 1024; // 10 MB

const getFileExtension = (
  fileName = ""
) => {
  const lastDot =
    fileName.lastIndexOf(".");

  if (lastDot === -1) {
    return "";
  }

  return fileName
    .slice(lastDot)
    .toLowerCase();
};

const hasAllowedExtension = (
  file,
  allowedExtensions
) => {
  if (!file) {
    return true;
  }

  return allowedExtensions.includes(
    getFileExtension(file.name)
  );
};

export const defaultEmployee = {
  name: "",
  email: "",
  role: "",
  phone: "",
  gender: "",
  emergencyPhone: "",
  fatherName: "",
  permanentAddress: "",
  temporaryAddress: "",
  cnic: "",
  cnicIssueDate: "",
  cnicExpiryDate: "",
  dob: "",
  maritalStatus: "",
  company: "",
  station: "",
  department: "",
  joiningDate: "",
  designation: "",
  salary: "",
  manager: "",
  workingStatus: "",
};

export const baseEmployeeSchema = Yup.object().shape({
  name: Yup.string()
    .trim()
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name cannot exceed 50 characters")
    .matches(
      /^[a-zA-Z\s.'-]+$/,
      "Name can only contain letters"
    )
    .required("Name is required"),

  fatherName: Yup.string()
    .trim()
    .min(3, "Father name must be at least 3 characters")
    .max(50, "Father name cannot exceed 50 characters")
    .matches(
      /^[a-zA-Z\s.'-]+$/,
      "Father name can only contain letters"
    )
    .required("Father name is required"),

  email: Yup.string()
    .trim()
    .email("Invalid email address")
    .max(100, "Email cannot exceed 100 characters")
    .required("Email is required"),

  // Pakistani phone number: exactly 11 digits
  phone: Yup.string()
    .trim()
    .matches(
      /^03[0-9]{9}$/,
      "Phone must be a valid 11-digit number (e.g. 03001234567)"
    )
    .required("Phone is required"),

  // Pakistani CNIC: exactly 13 digits without dashes
  cnic: Yup.string()
    .trim()
    .matches(
      /^[0-9]{13}$/,
      "CNIC must contain exactly 13 digits without dashes"
    )
    .required("CNIC is required"),

  department: Yup.string()
    .trim()
    .required("Department is required"),

  joiningDate: Yup.string()
    .required("Joining date is required"),

  cnicIssueDate: Yup.string()
    .required("CNIC issue date is required"),

  cnicExpiryDate: Yup.string()
    .required("CNIC expiry date is required"),

  dob: Yup.string()
    .required("Date of Birth is required"),

  role: Yup.string()
    .required("Role is required"),

  permanentAddress: Yup.string()
    .trim()
    .max(250, "Permanent address cannot exceed 250 characters")
    .required("Permanent address is required"),

  temporaryAddress: Yup.string()
    .trim()
    .max(250, "Temporary address cannot exceed 250 characters")
    .required("Temporary address is required"),

  designation: Yup.string()
    .trim()
    .required("Designation is required"),

  emergencyPhone: Yup.string()
    .trim()
    .matches(
      /^03[0-9]{9}$/,
      "Phone must be a valid 11-digit number (e.g. 03001234567)"
    )
    .required("Emergency phone is required"),

  workingStatus: Yup.string()
    .trim()
    .oneOf(
      ["probation", "contract", "permanent", "internship"],
      "Please select a valid working status"
    )
    .required("Working status is required"),

  gender: Yup.string()
    .trim()
    .oneOf(
      ["male", "female", "other"],
      "Please select a valid gender"
    )
    .required("Gender is required"),

  maritalStatus: Yup.string()
    .required("Marital Status is required"),

  company: Yup.string()
    .required("Company is required"),

  station: Yup.string()
    .required("Station is required"),

  // salary: Yup.number()
  //   .transform((value, originalValue) =>
  //     originalValue === "" ? undefined : value
  //   )
  //   .typeError("Salary must be a number")
  //   .test(
  //     "no-leading-zero",
  //     "Salary cannot start with zero",
  //     (value) => value === undefined || !String(value).startsWith("0")
  //   )
  //   .integer("Decimal value is not allowed")
  //   .positive("Salary must be greater than zero")
  //   .required("Salary is required"),
  salary: Yup.string()
    .required("Salary is required")
    .matches(
      /^[1-9][0-9]*$/,
      "Salary must start with 1-9 and contain only digits"
    ),
});

// export const buildEmployeeSchema = (
//   isEditMode = false
// ) => {
//   return baseEmployeeSchema.shape({
//     cnicImage: Yup.mixed()
//       .nullable()
//       .test(
//         "cnic-required",
//         "CNIC image is required",
//         (file) => {
//           if (isEditMode) {
//             return true;
//           }

//           return Boolean(file);
//         }
//       )
//       .test(
//         "cnic-format",
//         "CNIC must be PNG, JPG, or JPEG",
//         (file) =>
//           !file ||
//           hasAllowedExtension(file, [
//             ".png",
//             ".jpg",
//             ".jpeg",
//           ])
//       )
//       .test(
//         "cnic-size",
//         "CNIC must not exceed 10 MB",
//         (file) =>
//           !file ||
//           file.size <= MAX_FILE_SIZE
//       ),

//     resume: Yup.mixed()
//       .nullable()
//       .test(
//         "resume-required",
//         "Resume/CV is required",
//         (file) => {
//           if (isEditMode) {
//             return true;
//           }

//           return Boolean(file);
//         }
//       )
//       .test(
//         "resume-format",
//         "Resume must be PDF, DOC, or DOCX",
//         (file) =>
//           !file ||
//           hasAllowedExtension(file, [
//             ".pdf",
//             ".doc",
//             ".docx",
//           ])
//       )
//       .test(
//         "resume-size",
//         "Resume must not exceed 10 MB",
//         (file) =>
//           !file ||
//           file.size <= MAX_FILE_SIZE
//       ),

//     educationalCertificates:
//       Yup.array()
//         .ensure()
//         .test(
//           "certificates-required",
//           "At least one educational certificate is required",
//           (files) => {
//             if (isEditMode) {
//               return true;
//             }

//             return (
//               Array.isArray(files) &&
//               files.length > 0
//             );
//           }
//         )
//         .test(
//           "certificates-limit",
//           "Maximum 10 certificates are allowed",
//           (files) =>
//             !files ||
//             files.length <= 10
//         )
//         .test(
//           "certificates-format",
//           "Certificates must be PDF, DOC, or DOCX",
//           (files) =>
//             !files ||
//             files.every((file) =>
//               hasAllowedExtension(
//                 file,
//                 [
//                   ".pdf",
//                   ".doc",
//                   ".docx",
//                 ]
//               )
//             )
//         )
//         .test(
//           "certificates-size",
//           "Each certificate must not exceed 10 MB",
//           (files) =>
//             !files ||
//             files.every(
//               (file) =>
//                 file?.size <=
//                 MAX_FILE_SIZE
//             )
//         ),
//   });
// };