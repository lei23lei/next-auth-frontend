"use client";

import { signInWithGithub } from "@/app/actions/auth";

export const SignInButton = () => {
  return <button onClick={signInWithGithub}>Sign in with Github</button>;
};
