export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For SRE Teams &amp; Engineering Leaders
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Calculate the Real Business Cost of{" "}
          <span className="text-[#58a6ff]">Every Incident</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Stop guessing. Track incident duration, affected users, lost revenue, and team time to surface the true financial impact of outages — and justify infrastructure investments with hard numbers.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-10 py-4 rounded-lg transition-colors duration-200 shadow-lg"
        >
          Start Calculating — $89/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No contracts.</p>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-3 gap-6 border border-[#30363d] rounded-xl bg-[#161b22] p-8">
          <div>
            <p className="text-3xl font-bold text-[#58a6ff]">$5,600</p>
            <p className="text-sm text-[#8b949e] mt-1">avg cost per minute of downtime</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-[#58a6ff]">83%</p>
            <p className="text-sm text-[#8b949e] mt-1">of incidents are underreported in cost</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-[#58a6ff]">10x</p>
            <p className="text-sm text-[#8b949e] mt-1">ROI on reliability investments</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple, Transparent Pricing</h2>
        <div className="border border-[#58a6ff] rounded-2xl bg-[#161b22] p-8 text-center shadow-xl">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$89</p>
          <p className="text-[#8b949e] mb-8">/month per team</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited incident tracking",
              "Revenue &amp; user impact metrics",
              "Team time cost calculator",
              "Cost trend dashboards",
              "ROI analysis reports",
              "CSV &amp; PDF exports",
              "Slack &amp; PagerDuty integrations",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span dangerouslySetInnerHTML={{ __html: f }} />
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-xl bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">How does the cost calculation work?</h3>
            <p className="text-[#8b949e] text-sm">You input incident duration, number of affected users, estimated revenue per user per hour, and the hourly rates of responders. We aggregate these into a total business impact figure, broken down by category.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">Can I use this to justify reliability investments?</h3>
            <p className="text-[#8b949e] text-sm">Yes. The ROI analysis module lets you compare historical incident costs against the cost of proposed infrastructure improvements, giving you a clear business case to present to leadership.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">Is there a free trial?</h3>
            <p className="text-[#8b949e] text-sm">We offer a 14-day money-back guarantee. If the calculator does not deliver value in the first two weeks, contact support for a full refund — no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} Incident Cost Impact Calculator. All rights reserved.
      </footer>
    </main>
  );
}
