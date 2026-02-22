import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gold text-sm font-semibold uppercase tracking-widest mb-4">
            Israir Airline · Passenger Rights
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">
            Did Israir cancel or delay your flight?
            <br />
            <span className="text-gold">You may be owed up to ₪3,580.</span>
          </h1>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Our AI analyzes your case under Israeli aviation law and EU 261/2004,
            calculates exactly what you&apos;re owed, and writes your demand
            letter and email — for free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/claim"
              className="inline-block bg-gold text-white font-bold text-lg px-10 py-4 rounded-xl hover:bg-amber-500 transition-colors shadow-lg"
            >
              Check My Rights →
            </Link>
            <Link
              href="/chat"
              className="inline-block bg-white/10 hover:bg-white/20 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-colors border border-white/20"
            >
              💬 Ask AI First
            </Link>
          </div>
          <p className="text-white/40 text-sm mt-4">
            Free · No registration · Takes 2 minutes
          </p>
        </div>

        {/* Trust bar */}
        <div className="max-w-3xl mx-auto mt-12 pt-8 border-t border-white/10">
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { stat: "₪3,580", label: "Max compensation" },
              { stat: "5 AI Agents", label: "Working on your case" },
              { stat: "100% Free", label: "No win, no fee" },
            ].map((item) => (
              <div key={item.stat}>
                <p className="text-gold font-bold text-xl sm:text-2xl">{item.stat}</p>
                <p className="text-white/50 text-xs sm:text-sm mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-navy text-center mb-10">
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            {
              step: "1",
              icon: "📋",
              title: "Fill in your flight details",
              desc: "Tell us your flight number, what happened, and your contact info. Takes about 2 minutes.",
            },
            {
              step: "2",
              icon: "🤖",
              title: "AI agents analyze your case",
              desc: "5 specialized AI agents review Israeli law, calculate your compensation, and draft your documents.",
            },
            {
              step: "3",
              icon: "💰",
              title: "Send and get paid",
              desc: "Receive a ready-to-send email, a formal demand letter, and a step-by-step action plan.",
            },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-navy/5 text-3xl mb-4">
                {item.icon}
              </div>
              <div className="text-xs font-bold text-gold uppercase tracking-widest mb-1">
                Step {item.step}
              </div>
              <h3 className="font-bold text-navy mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Rights summary */}
      <section className="bg-white py-14 px-6 border-y border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-navy text-center mb-2">
            Your Rights Under Israeli Law
          </h2>
          <p className="text-gray-500 text-center text-sm mb-8">
            Israeli Aviation Services Law 5772-2012 covers all flights to or from Israel
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                icon: "❌",
                title: "Flight Cancelled (< 14 days notice)",
                amount: "Up to ₪3,580",
                desc: "Plus full ticket refund. Israeli Tibi Law 2012.",
                highlight: true,
              },
              {
                icon: "⏰",
                title: "Flight Delayed 8+ Hours",
                amount: "Up to ₪3,580",
                desc: "Treated as cancellation. Same compensation applies.",
                highlight: true,
              },
              {
                icon: "🚫",
                title: "Denied Boarding (Overbooking)",
                amount: "Up to ₪3,580",
                desc: "Plus immediate care (meals, hotel, transport).",
                highlight: false,
              },
              {
                icon: "🛫",
                title: "Departing EU Airport",
                amount: "Up to €600",
                desc: "EU Regulation 261/2004 applies additionally.",
                highlight: false,
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`flex gap-4 p-5 rounded-xl border ${
                  item.highlight
                    ? "border-gold/30 bg-amber-50"
                    : "border-gray-200 bg-gray-50"
                }`}
              >
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-navy text-sm">
                    {item.title}
                  </h3>
                  <p className="text-gold font-bold text-lg">{item.amount}</p>
                  <p className="text-gray-500 text-xs mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-navy text-center mb-10">
          What You Get — Instantly
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[
            {
              icon: "⚖️",
              title: "Legal Eligibility Analysis",
              desc: "AI reviews your specific situation against Israeli and EU law and tells you exactly where you stand.",
            },
            {
              icon: "🧮",
              title: "Precise Compensation Amount",
              desc: "Exact NIS and EUR amounts calculated per-passenger under Tibi Law and EU 261/2004.",
            },
            {
              icon: "📄",
              title: "Formal Demand Letter",
              desc: "A professionally drafted legal letter citing the specific laws and amounts — ready to print and send.",
            },
            {
              icon: "✉️",
              title: "Ready-to-Send Email",
              desc: "A short, firm email to Israir customer service. Click 'Open in Email App' to send in one step.",
            },
            {
              icon: "🗺️",
              title: "Step-by-Step Action Plan",
              desc: "What to do today, in 30 days, and if Israir ignores you — including how to file with the CAAI.",
            },
            {
              icon: "🌐",
              title: "Hebrew or English",
              desc: "All documents generated in your preferred language — formal Modern Hebrew or professional English.",
            },
          ].map((item) => (
            <div key={item.title} className="flex gap-4 p-5 rounded-xl border border-gray-200 bg-white">
              <span className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</span>
              <div>
                <h3 className="font-semibold text-navy text-sm mb-1">{item.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-16 px-6 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">
          Ready to claim what you&apos;re owed?
        </h2>
        <p className="text-white/60 mb-8 max-w-md mx-auto">
          It takes 2 minutes. No legal knowledge needed. Our AI handles everything.
        </p>
        <Link
          href="/claim"
          className="inline-block bg-gold text-white font-bold text-lg px-10 py-4 rounded-xl hover:bg-amber-500 transition-colors shadow-lg"
        >
          Start My Claim →
        </Link>
        <p className="text-white/30 text-xs mt-4">
          Free · No registration · No account required
        </p>
      </section>
    </div>
  );
}
