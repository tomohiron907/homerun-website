import { site } from "@/lib/site";
import DownloadButton from "./DownloadButton";
import GitHubButton from "./GitHubButton";

const points = [
  "Free to use, at home and at work",
  "No account, no licence key, no trial",
  "Read, change and share the source",
  "Universal binary — Apple Silicon and Intel",
  "Signed, notarized, and stapled by Apple",
  "Updates delivered in-app",
];

export default function OpenSource() {
  return (
    <section id="open-source" className="border-t border-gray-100 py-32">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-xs font-mono uppercase tracking-widest text-gray-400">
          Open source
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">
          Free, and yours to change.
        </h2>

        <div className="mt-16 grid gap-12 rounded-2xl border border-gray-200 p-8 md:grid-cols-2 md:gap-16 md:p-12">
          <div>
            <p className="leading-relaxed text-gray-500">
              {site.name} is released under the{" "}
              <a
                href={site.licenseUrl}
                className="text-gray-900 underline underline-offset-4"
              >
                {site.license} licence
              </a>
              . Download the app, or build it yourself from source. Bug
              reports, ideas and pull requests are welcome on GitHub.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <DownloadButton size="lg" />
              <GitHubButton size="lg" />
            </div>
          </div>

          <ul className="space-y-3">
            {points.map((item) => (
              <li key={item} className="flex items-baseline gap-3 text-gray-500">
                <span aria-hidden className="font-mono text-xs text-gray-900">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
