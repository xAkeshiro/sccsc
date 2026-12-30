import { V2Shell } from "@/components/v2/shell";

/** The v2 redesign, in review. The live home page stays at / until v2 is approved. */
export default function V2Layout({ children }: LayoutProps<"/v2">) {
  return <V2Shell home="/v2">{children}</V2Shell>;
}
