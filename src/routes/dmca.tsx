import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/dmca")({
  head: () => ({
    meta: [
      { title: "DMCA Policy & Copyright Takedown — SnapTok" },
      {
        name: "description",
        content:
          "SnapTok's DMCA policy. Submit a copyright takedown notice or counter-notice for content downloaded via our tools.",
      },
      { property: "og:title", content: "DMCA Policy — SnapTok" },
      { property: "og:description", content: "Copyright takedown and counter-notice procedure for SnapTok." },
      { property: "og:url", content: "https://www.snaptok.org/dmca" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://www.snaptok.org/dmca" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "DMCA Policy & Copyright Takedown — SnapTok",
          description: "SnapTok's DMCA policy. Submit a copyright takedown notice or counter-notice for content downloaded via our tools.",
          url: "https://www.snaptok.org/dmca",
          isPartOf: { "@type": "WebSite", name: "SnapTok", url: "https://www.snaptok.org/" },
        }),
      },
    ],
  }),
  component: DmcaPage,
});

function DmcaPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 prose prose-neutral dark:prose-invert">
      <h1>DMCA Policy</h1>
      <p>
        SnapTok ("we", "us") respects the intellectual property rights of others and expects users of our service to do
        the same. In accordance with the Digital Millennium Copyright Act of 1998 ("DMCA"), the text of which can be
        found on the U.S. Copyright Office website at{" "}
        <a href="https://www.copyright.gov/legislation/dmca.pdf" rel="noopener noreferrer">copyright.gov</a>, SnapTok
        will respond expeditiously to claims of copyright infringement that are reported to our Designated Copyright
        Agent listed below.
      </p>

      <h2>About SnapTok</h2>
      <p>
        SnapTok is a free online tool that fetches publicly available media from URLs supplied by users. We do not host,
        store, or cache video or image content on our servers. All media is streamed directly from the original platform
        to the end user's device. If you believe content accessible through our tool infringes your copyright, the most
        effective remedy is to request its removal from the originating platform (TikTok, Instagram, Facebook, etc.).
      </p>

      <h2>Filing a DMCA Takedown Notice</h2>
      <p>To file a notice of copyright infringement with us, you must provide a written communication that contains:</p>
      <ol>
        <li>A physical or electronic signature of the copyright owner or a person authorized to act on their behalf.</li>
        <li>Identification of the copyrighted work claimed to have been infringed.</li>
        <li>
          Identification of the material that is claimed to be infringing, including the URL where it is accessible
          through our service.
        </li>
        <li>Your contact information: full name, address, telephone number, and email address.</li>
        <li>
          A statement that you have a good faith belief that the use of the material is not authorized by the copyright
          owner, its agent, or the law.
        </li>
        <li>
          A statement, made under penalty of perjury, that the information in the notice is accurate and that you are
          the copyright owner or authorized to act on the copyright owner's behalf.
        </li>
      </ol>

      <h2>Designated Copyright Agent</h2>
      <p>Send DMCA notices to:</p>
      <p>
        <strong>Email:</strong> dmca@snaptok.org
        <br />
        <strong>Subject line:</strong> "DMCA Takedown Notice"
      </p>

      <h2>Counter-Notice</h2>
      <p>
        If you believe that your content was removed (or to which access was disabled) is not infringing, or that you
        have authorization from the copyright owner to use the material, you may send a counter-notice containing the
        information required under 17 U.S.C. § 512(g) to the same email address above.
      </p>

      <h2>Repeat Infringer Policy</h2>
      <p>
        It is our policy, in appropriate circumstances and at our sole discretion, to disable and/or terminate the
        accounts or access of users who repeatedly infringe copyrights.
      </p>

      <h2>Response Time</h2>
      <p>
        Valid DMCA notices are typically processed within 24–72 hours. We reserve the right to require additional
        information before acting on a notice.
      </p>

      <p className="mt-12 text-sm text-muted-foreground">
        Last updated: June 16, 2026 · <Link to="/">Back to home</Link>
      </p>
    </main>
  );
}
