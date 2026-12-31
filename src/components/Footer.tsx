import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-100 py-16">
      <div className="mx-auto flex max-w-5xl flex-wrap items-start justify-between gap-8 px-6">
        <div>
          <p className="text-lg font-bold tracking-tight text-gray-900">
            {site.name}
          </p>
          <p className="mt-2 text-sm text-gray-400">
            A keyboard-first file browser for macOS.
          </p>
          <p className="mt-6 text-sm text-gray-400">
            © 2026 {site.vendor}. Released under the {site.license} licence.
          </p>
        </div>

        <ul className="space-y-2 text-sm">
          <li>
            <a
              href={site.vendorUrl}
              className="text-gray-500 transition-colors hover:text-gray-900"
            >
              {site.vendor}
            </a>
          </li>
          <li>
            <a
              href={site.repoUrl}
              className="text-gray-500 transition-colors hover:text-gray-900"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href="/privacy/"
              className="text-gray-500 transition-colors hover:text-gray-900"
            >
              Privacy
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
