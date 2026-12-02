export const registrationRoles = ["customer", "vendor"] as const;
export type RegistrationRole = (typeof registrationRoles)[number];

export function isRegistrationRole(value: string): value is RegistrationRole {
  return registrationRoles.some((role) => role === value);
}
