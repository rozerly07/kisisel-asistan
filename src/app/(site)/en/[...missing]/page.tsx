import { notFound } from "next/navigation";

// /en altında olmayan adresler İngilizce "We could not find this page" ekranını açar.
export default function Unknown() {
  notFound();
}
