"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server";

export async function updateUsername(formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase.auth.updateUser({
    data: {
      full_name: formData.get("name") as string,
    },
  });

  if (error) {
    console.error("Error updating profile:", error.message);
    return;
  }

  revalidatePath("/", "layout");
}
