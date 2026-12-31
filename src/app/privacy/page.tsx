import type { Metadata } from "next";
import LegalPage, { Section } from "@/components/LegalPage";
import { site, legal, endpoints } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy — ${site.name}`,
  description: `How ${site.name} handles your data. Short version: it does not collect any.`,
  alternates: { canonical: `${site.url}/privacy/` },
};

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      lead={`${site.name} has no analytics, no telemetry and no crash reporting. This page exists to say exactly what the app does talk to, and why.`}
    >
      <Section heading="Who we are">
        <p>
          {site.name} is developed and supported by {legal.company} (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;). It is open source,
          so you can check everything on this page against{" "}
          <a href={site.repoUrl}>the source code</a>.
        </p>
      </Section>

      <Section heading="What the app collects">
        <p>
          Nothing. {site.name} does not send us your file names, folder contents,
          search queries, keystrokes or usage statistics. It contains no
          analytics SDK and no crash reporter. The files you browse never leave
          your Mac.
        </p>
      </Section>

      <Section heading="What the app connects to">
        <p>
          There is exactly one outbound connection, which you can verify with a
          network monitor:
        </p>
        <ul>
          <li>
            <strong>Update check</strong> — the app requests{" "}
            <code>{endpoints.updates}</code> to see whether a newer version
            exists. This is a plain file download. Like any web request it leaves
            your IP address and user agent in our hosting provider&rsquo;s standard
            server logs; we do not tie those logs to a person.
          </li>
        </ul>
      </Section>

      <Section heading="This website">
        <p>
          This site is a set of static files. It sets no cookies, embeds no
          analytics script, and loads no third-party fonts or trackers. Our
          hosting provider keeps ordinary access logs (IP address, user agent,
          requested path) for security and abuse prevention.
        </p>
      </Section>

      <Section heading="Data retention and your rights">
        <p>
          The only personal data we hold is correspondence you send us.
          You can ask us to tell you what we hold, to correct
          it, or to delete it — email{" "}
          <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> and we
          will respond within 30 days.
        </p>
      </Section>

      <Section heading="Changes to this policy">
        <p>
          If we change what the app connects to, we will update this page and
          move the effective date at the top before shipping the release that
          makes the change.
        </p>
      </Section>

      <Section heading="Contact">
        <p>
          {legal.company} —{" "}
          <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
        </p>
      </Section>
    </LegalPage>
  );
}
