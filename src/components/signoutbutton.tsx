"use client";

import { signOutAction } from "@/app/actions/auth";
export const SignOutButton = () => {
  return <button onClick={signOutAction}>Sign out</button>;
};
