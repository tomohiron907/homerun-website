import { assets, clipVersion } from "@/lib/assets";
import { navigationKeys } from "@/lib/features";
import AppWindow, { MockHint } from "./AppWindow";
import { KeyCombo } from "./Kbd";
import MediaFrame from "./MediaFrame";

export default function Demo() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-32">
      <MediaFrame
        clip={assets.demo}
        alt="Moving through folders with H, J, K and L, previewing an image with space, then hiding HomeRun"
        fallback={
          <div>
            <AppWindow path="~/" cursor="walk" />
            <MockHint />
          </div>
        }
      />
      <dl className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4">
        {navigationKeys.map((shortcut) => (
          <div key={shortcut.label} className="flex items-baseline gap-3">
            <dt>
              <KeyCombo keys={shortcut.keys} />
            </dt>
            <dd className="text-sm text-gray-500">{shortcut.label}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 text-center text-xs text-gray-400">
        The clips on this page show the HomeRun {clipVersion} interface with
        sample files, on a drawn desktop.
      </p>
    </section>
  );
}
