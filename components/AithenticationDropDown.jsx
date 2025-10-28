"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useClerk, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export function DropdownMenuDemo() {
  const router = useRouter();
  const { isSignedIn, user } = useUser();
  const { signOut } = useClerk();
  const handleSignIn = () => {
    router.push("/sign-in");
  };
  const handleSignUp = () => {
    router.push("/sign-up");
  };

  const handleSignOut = () => {
    signOut;
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className=" ml-3 mt-3">
          {isSignedIn ? user.fullName || "Account" : "Create Account"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        {!isSignedIn ? (
          <>
            <DropdownMenuItem onSelect={handleSignIn}>Sign In</DropdownMenuItem>
            <DropdownMenuItem onSelect={handleSignUp}>Sign Up</DropdownMenuItem>
          </>
        ) : (
          <DropdownMenuItem onSelect={handleSignOut}>Sign Out</DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
