export type ContactInput = {
  name: string;
  email: string;
  organization: string;
  message: string;
  website: string;
};

export type ContactErrors = Partial<Record<"name" | "email" | "organization" | "message" | "form", string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeContact(body: unknown): ContactInput {
  const record = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const read = (key: string) => (typeof record[key] === "string" ? record[key].trim() : "");
  return {
    name: read("name"),
    email: read("email").toLowerCase(),
    organization: read("organization"),
    message: read("message"),
    website: read("website"),
  };
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (input.name.length < 2 || input.name.length > 80) {
    errors.name = "Enter a name between 2 and 80 characters.";
  }
  if (!EMAIL_PATTERN.test(input.email) || input.email.length > 120) {
    errors.email = "Enter a valid email address.";
  }
  if (input.organization.length > 120) {
    errors.organization = "Organization must be 120 characters or fewer.";
  }
  if (input.message.length < 20 || input.message.length > 4000) {
    errors.message = "Write a message between 20 and 4,000 characters.";
  }
  return errors;
}
