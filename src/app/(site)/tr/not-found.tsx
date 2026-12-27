import { Missing } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";

export default async function NotFound() {
  return <Shell c={await getContent()} lang="tr" current={null}><Missing lang="tr" /></Shell>;
}
