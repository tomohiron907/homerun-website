import { site } from "@/lib/site";
import DownloadButton from "./DownloadButton";
import { KeyCombo } from "./Kbd";

export default function Install() {
  return (
    <section id="install" className="border-t border-gray-100 py-32">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-xs font-mono uppercase tracking-widest text-gray-400">
          Install
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">
          Up and running in a minute
        </h2>

        <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <ol className="list-decimal space-y-4 pl-5 leading-relaxed text-gray-500 marker:font-mono marker:text-sm marker:text-gray-400">
              <li>Download HomeRun and open the DMG.</li>
              <li>Drag HomeRun to Applications and launch it.</li>
              <li>
                Press <KeyCombo keys={["⌘", "Space"]} /> to show it, and again
                to hide it.
              </li>
            </ol>
            <div className="mt-10">
              <DownloadButton size="lg" />
            </div>
          </div>

          <div className="space-y-6 leading-relaxed text-gray-500">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="font-semibold text-gray-900">
                Spotlight uses the same key
              </h3>
              <p className="mt-2">
                macOS assigns <KeyCombo keys={["⌘", "Space"]} /> to Spotlight.
                Turn that off in System Settings → Keyboard → Keyboard Shortcuts
                → Spotlight, or choose another key for HomeRun in the config
                file.
              </p>
            </div>
            <p>
              HomeRun needs macOS {site.minMacOS} or later. It is developed and
              tested on Apple silicon. The download is a universal build that
              includes Intel, but it has not been tested on an Intel Mac.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
