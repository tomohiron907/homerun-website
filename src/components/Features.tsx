import { assets } from "@/lib/assets";
import { features, type Feature } from "@/lib/features";
import AppWindow, { MockHint } from "./AppWindow";
import MediaFrame from "./MediaFrame";
import { KeyCombo } from "./Kbd";

function FeatureBlock({ feature }: { feature: Feature }) {
  return (
    <div>
      <div className="grid gap-8 md:grid-cols-[1fr_minmax(0,17rem)] md:gap-16">
        <div>
          <h3 className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
            {feature.title}
          </h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-gray-500">
            {feature.body}
          </p>
        </div>

        {feature.shortcuts.length > 0 && (
          <dl className="space-y-3 md:pt-2">
            {feature.shortcuts.map((shortcut) => (
              <div key={shortcut.label} className="flex items-baseline gap-4">
                <dt className="w-24 shrink-0">
                  <KeyCombo keys={shortcut.keys} />
                </dt>
                <dd className="text-sm text-gray-500">{shortcut.label}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="mt-10">
        <MediaFrame
          clip={assets.features[feature.id] ?? null}
          alt={feature.alt}
          fallback={
            <div>
              <AppWindow path="~/" cursor="walk" />
              <MockHint compact />
            </div>
          }
        />
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="border-t border-gray-100 py-32">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-xs font-mono uppercase tracking-widest text-gray-400">
          Features
        </p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">
          Everything within reach of your fingers
        </h2>

        <div className="mt-20 space-y-28">
          {features.map((feature) => (
            <FeatureBlock key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
