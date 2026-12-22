"use client";

import { useTransition } from "react";
import { BadgeCheckIcon, LogOutIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signout } from "@/app/(auth)/actions";
import { cn } from "@/utils/utils";
import Link from "next/link";

type DropdownMenuAvatarProps = {
  avatarURL?: string;
};

export function DropdownMenuAvatar({ avatarURL }: DropdownMenuAvatarProps) {
  const [isPending, startTransition] = useTransition();

  const handleSignOut = () => {
    startTransition(async () => {
      await signout();
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "cursor-pointer rounded-full transition-all duration-300 hover:bg-cyan-400",
              "hover:shadow-[0_0_5px_rgba(34,211,238,0.8),0_0_10px_rgba(34,211,238,0.4)]",
            )}
          >
            <Avatar>
              <AvatarImage src={avatarURL} alt="avatar" />
              <AvatarFallback>AU</AvatarFallback>
            </Avatar>
          </Button>
        }
      />
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuItem render={<Link href="/profile" />}>
            <BadgeCheckIcon />
            Profile
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          variant="destructive"
          disabled={isPending}
          onClick={handleSignOut}
        >
          <LogOutIcon />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
