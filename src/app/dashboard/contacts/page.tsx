import { redirect } from "next/navigation";

// The storefront no longer has a contact form, so this admin page is disabled.
export default function Page() {
  redirect("/dashboard");
}
