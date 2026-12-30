import { V2Shell } from "@/components/v2/shell";

/** The v2 redesign, in review. The live home page stays at / until v2 is approved. */
export default function V2Layout({ children }: LayoutProps<"/v2">) {
  return (
    <V2Shell
      home="/v2"
      banner={
        <p className="bg-sun-400 px-4 py-2 text-center text-sm font-medium text-ink-900">
          Design preview. The photos are temporary stock photos, not our students.
        </p>
      }
    >
      {children}
    </V2Shell>
  );
}
