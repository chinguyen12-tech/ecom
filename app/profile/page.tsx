"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useAuth, type UserProfile } from "@/context/AuthContext";

export default function ProfilePage() {
  const { isLoggedIn, user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<UserProfile>(
    user ?? { name: "", email: "", phone: "", address: "" }
  );

  if (!isLoggedIn || !user) {
    return (
      <main className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold">My Profile</h1>
        <p className="mt-2 text-sm text-gray-500">Please log in to view your profile.</p>
        <Link href="/auth/login" className="mt-6 rounded-md bg-black px-6 py-3 text-sm text-white">
          Login
        </Link>
      </main>
    );
  }

  function startEditing() {
    setForm(user!);
    setIsEditing(true);
  }

  function updateField(field: keyof UserProfile, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateProfile(form);
    setIsEditing(false);
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">My Profile</h1>
        <div className="flex gap-4 text-sm">
          <Link href="/profile/orders" className="font-medium text-black underline">
            My Orders
          </Link>
          <Link href="/wishlist" className="font-medium text-black underline">
            Wishlist
          </Link>
        </div>
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="space-y-4 rounded-lg border border-gray-200 p-6">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Full Name</label>
            <input
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Phone</label>
            <input
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              placeholder="Add a phone number"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Address</label>
            <input
              value={form.address}
              onChange={(event) => updateField("address", event.target.value)}
              placeholder="Add an address"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
            />
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="flex-1 rounded-md border border-gray-300 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-md bg-black py-2 text-sm font-semibold text-white hover:bg-gray-800"
            >
              Save Changes
            </button>
          </div>
        </form>
      ) : (
        <div className="rounded-lg border border-gray-200 p-6">
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-gray-500">Full Name</dt>
              <dd className="mt-1 font-medium text-gray-900">{user.name}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Email</dt>
              <dd className="mt-1 font-medium text-gray-900">{user.email}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Phone</dt>
              <dd className="mt-1 font-medium text-gray-900">{user.phone || "Not provided"}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Address</dt>
              <dd className="mt-1 font-medium text-gray-900">{user.address || "Not provided"}</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={startEditing}
            className="mt-6 rounded-md bg-black px-6 py-2 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Edit Profile
          </button>
        </div>
      )}
    </main>
  );
}
