"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Spinner } from "./ui/spinner";
import { showToast } from "./showToast";
import { Trash2Icon } from "lucide-react";
import { deletePost } from "@/app/(main)/posts/actions";
import { cn } from "@/utils/utils";

type DeleteButtonProps = {
  id: number;
};

export const DeletePostButton = ({ id }: DeleteButtonProps) => {
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      const result = await deletePost(id);

      if (!result.success) {
        showToast({
          type: "error",
          title: "Error",
          description: result.message,
        });
        return;
      }

      showToast({ type: "success", description: result.message });
      setOpen(false);
      router.push("/posts");
      router.refresh();
    } finally {
      setIsDeleting(false);
    }
  };

  const deleteBtn = (
    <button
      type="button"
      disabled={isDeleting}
      className="mt-2 w-full rounded-lg bg-red-600 p-2 text-white hover:bg-red-700"
    >
      {!isDeleting ? "Delete" : <Spinner />}
    </button>
  );

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger render={deleteBtn} />
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia
            className={cn(
              "bg-destructive/10 text-destructive",
              "dark:bg-destructive/20 dark:text-destructive",
            )}
          >
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete post?</AlertDialogTitle>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>

          <AlertDialogAction
            variant="destructive"
            disabled={isDeleting}
            onClick={handleDelete}
          >
            {!isDeleting ? "Delete" : <Spinner />}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
