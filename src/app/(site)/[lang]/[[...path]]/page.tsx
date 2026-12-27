import { notFound } from "next/navigation";

// Sitede olmayan her adres buraya düşer ve "Bu sayfayı bulamadık" ekranını açar.
export default function Unknown() {
  notFound();
}
