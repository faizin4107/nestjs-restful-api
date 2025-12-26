// import { toast } from "sonner"
// import * as z from "zod"
// import { ShippingMethod } from "@/entities/selling/customerAgreementSettings"

// // Regex for prohibited characters in the local part of the email
// const prohibitedChars = /[()<>[\]:;@\\,/" ]/

// export const getShipmentSummarySchema = (
//   shippingMethod: ShippingMethod,
//   registeredEmail?: string
// ) => {
//   return z.object({
//     // Contact Details
//     contact: z
//       .object({
//         first_name: z.string().min(1, "Required"),
//         last_name: z.string().min(1, "Required"),
//         email_id: z
//           .string()
//           .email()
//           .min(1, "Required")
//           .refine(
//             (email) => {
//               const [localPart] = email.split("@")

//               // Check if local part has any prohibited characters or consecutive dots
//               return (
//                 !prohibitedChars.test(localPart) &&
//                 !localPart.startsWith(".") &&
//                 !localPart.endsWith(".") &&
//                 !localPart.includes("..")
//               )
//             },
//             {
//               message: "Email ID contains prohibited characters",
//             }
//           )
//           .refine(
//             (email) => {
//               const domainPart = email.split("@")[1]

//               // Check if domain part has consecutive dots or starts/ends with a dot
//               return (
//                 domainPart &&
//                 !domainPart.startsWith(".") &&
//                 !domainPart.endsWith(".") &&
//                 !domainPart.includes("..")
//               )
//             },
//             {
//               message: "Email domain contains prohibited characters",
//             }
//           ),
//         territory: z.string().min(1, "Required"),
//         mobile_no: z.string().min(1, "Required"),
//       })
//       .refine(
//         async (data) => {
//           if (registeredEmail === data.email_id) {
//             return true
//           }

//           const result = await $api.user.is_registered(data.email_id)

//           if (result) {
//             toast.error(
//               `User is already registered with this email: ${data.email_id}`
//             )
//             return false
//           }
//           return true
//         },
//         { message: "Already exists. Use an other email" }
//       ),

//     // Address
//     address: z.object({
//       address_line1: z
//         .string()
//         .min(1, "Address is required")
//         .max(shippingMethod?.address_length || 75),
//       address_line2: z
//         .string()
//         .min(1, "Required")
//         .max(shippingMethod?.house_number_length || 20),
//       city: z.string().min(1, "City is required"),
//       country: z.string().min(1, "Country is required"),
//       pincode: z.string().min(1, "Required").max(20),
//     }),
//   })
// }
