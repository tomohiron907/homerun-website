import { assets } from "@/lib/assets";
import { bundledActions } from "@/lib/features";
import MediaFrame from "./MediaFrame";
import { KeyCombo } from "./Kbd";

const exampleScript = `#!/bin/bash
# ~/.config/HomeRun/actions/resize_for_web.sh
sips -Z 1200 "$1" --out "\${1%.png}-web.png" >/dev/null
echo "Resized for web"`;

export default function Actions() {
  return (
    <section id="actions" className="border-t border-gray-100 py-32">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-xs font-mono uppercase tracking-widest text-gray-400">
          Actions
        </p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">
          If you can script it, you can run it
        </h2>
        <p className="mt-6 max-w-2xl leading-relaxed text-gray-500">
          Drop a shell script into{" "}
          <code className="font-mono text-sm text-gray-900">
            ~/.config/HomeRun/actions/
          </code>{" "}
          and it joins the actions menu. Press{" "}
          <KeyCombo keys={["⌘", "⇧", "X"]} /> on a file and pick the script. It
          receives the path as <code className="font-mono text-sm text-gray-900">$1</code>,
          and what it prints is shown when it finishes.
        </p>

        <div className="mt-16">
          <MediaFrame
            clip={assets.actions}
            alt="Running a Resize For Web script on dashboard.png from the actions menu"
            fallback={null}
          />
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="min-w-0">
            <p className="text-xs font-mono uppercase tracking-widest text-gray-400">
              The script in the clip
            </p>
            <pre className="mt-6 overflow-x-auto rounded-xl bg-[#0a0a0a] p-5 font-mono text-xs leading-relaxed text-gray-300">
              <code>{exampleScript}</code>
            </pre>
          </div>

          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-gray-400">
              Bundled with the app
            </p>
            <ul className="mt-6 divide-y divide-gray-100 border-y border-gray-100">
              {bundledActions.map((action) => (
                <li
                  key={action.name}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3"
                >
                  <span className="font-mono text-sm text-gray-900">
                    {action.name}
                  </span>
                  <span className="text-sm text-gray-500">
                    {action.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
