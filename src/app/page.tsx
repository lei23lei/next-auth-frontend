"use server";

import { signOutAction } from "./actions/auth";
import { SignInButton } from "@/components/signinbutton";
import { auth } from "./auth";
import { SignOutButton } from "@/components/signoutbutton";
export default async function Home() {
  const session = await auth();
  if (session) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <div>Logged in {session.user?.name}</div>
        <SignOutButton />
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <SignInButton />
      <button onClick={signOutAction}>Sign out</button>
    </div>
  );
}
