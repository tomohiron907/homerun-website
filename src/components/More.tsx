import { moreFeatures } from "@/lib/features";
import { KeyCombo } from "./Kbd";

export default function More() {
  return (
    <section className="border-t border-gray-100 py-32">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-xs font-mono uppercase tracking-widest text-gray-400">
          And the rest
        </p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">
          The everyday work has keys too
        </h2>

        <div className="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {moreFeatures.map((item) => (
            <div key={item.title}>
              <h3 className="flex flex-wrap items-center gap-3 text-lg font-semibold tracking-tight text-gray-900">
                {item.title}
                {item.keys && <KeyCombo keys={item.keys} />}
              </h3>
              <p className="mt-2 leading-relaxed text-gray-500">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
