import { redirect } from "next/navigation";

// FAQs are not shown on the storefront, so this admin page is disabled.
export default function Page() {
  redirect("/dashboard");
}
