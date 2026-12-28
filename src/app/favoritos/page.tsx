import { redirect } from "next/navigation";

export default function FavoritesPage() {
  redirect("/?guardados=1");
}
