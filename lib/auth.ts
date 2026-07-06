export function nameFromEmail(email: string): string {
  const local = email.split("@")[0] ?? "";
  return (
    local
      .split(/[._-]/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ") || "Member"
  );
}

export interface TestAccountProfile {
  name: string;
  phone: string;
  address: string;
  password: string;
}

// A seeded account so logging in with this exact email returns a fully
// filled-out profile (name/phone/address) instead of the blank phone/address
// every other email gets — handy for testing Profile editing, checkout
// pre-fill, and the review flow without typing fake data each time.
export const testAccounts: Record<string, TestAccountProfile> = {
  "jane.doe@example.com": {
    name: "Jane Doe",
    phone: "0912 345 678",
    address: "45 Nguyen Hue, District 1, Ho Chi Minh City",
    password: "1234567",
  },
};

export interface LoginProfile {
  name: string;
  phone: string;
  address: string;
}

export type LoginAttemptResult =
  | { ok: true; profile: LoginProfile }
  | { ok: false; error: string };

// There's no backend, so any email/password logs in as a fresh demo user —
// except a seeded test account, which now requires its real password. This
// gives the test account actual credential checking without turning the rest
// of the app's "log in as anyone" demo behavior into a real auth system.
export function attemptLogin(email: string, password: string): LoginAttemptResult {
  const testAccount = testAccounts[email.trim().toLowerCase()];

  if (testAccount) {
    if (password !== testAccount.password) {
      return { ok: false, error: "Incorrect password for this test account." };
    }
    return {
      ok: true,
      profile: {
        name: testAccount.name,
        phone: testAccount.phone,
        address: testAccount.address,
      },
    };
  }

  return { ok: true, profile: { name: nameFromEmail(email), phone: "", address: "" } };
}

