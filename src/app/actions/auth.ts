"use server";

import { signIn, signOut } from "@/app/auth";

export const signInWithGithub = async () => {
  await signIn("github");
};

export const signOutAction = async () => {
  await signOut();
};
