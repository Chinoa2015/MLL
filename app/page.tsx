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
            Our AI agents analyze your specific case under Israeli aviation law
            and EU 261/2004, calculate exactly what you&apos;re owed, and write
            your demand letter and email — for free.
          </p>
          <Link
            href="/claim"
            className="inline-block bg-gold text-white font-bold text-lg px-10 py-4 rounded-xl hover:bg-amber-500 transition-colors shadow-lg"
          >
            Check My Rights →
          </Link>
          <p className="text-white/40 text-sm mt-4">
            Free · No registration · Takes 2 minutes
          </p>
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
              title: "Get your money",
              desc: "Receive a ready-to-send email, a formal demand letter, and a step-by-step action plan.",
            },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-navy/5 text-3xl mb-4">
                {item.icon}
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
          <h2 className="text-2xl font-bold text-navy text-center mb-8">
            Your Rights Under Israeli Law
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                icon: "❌",
                title: "Flight Cancelled (< 14 days notice)",
                amount: "Up to ₪3,580",
                desc: "Plus full ticket refund. Israeli Tibi Law 2012.",
              },
              {
                icon: "⏰",
                title: "Flight Delayed 8+ Hours",
                amount: "Up to ₪3,580",
                desc: "Treated as cancellation. Same compensation applies.",
              },
              {
                icon: "🚫",
                title: "Denied Boarding (Overbooking)",
                amount: "Up to ₪3,580",
                desc: "Plus immediate care (meals, hotel, transport).",
              },
              {
                icon: "🛫",
                title: "Departing EU Airport",
                amount: "Up to €600",
                desc: "EU Regulation 261/2004 applies additionally.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-4 p-5 rounded-xl border border-gray-200 bg-gray-50"
              >
                <span className="text-2xl">{item.icon}</span>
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

      {/* CTA */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-2xl font-bold text-navy mb-4">
          Ready to claim what you&apos;re owed?
        </h2>
        <p className="text-gray-500 mb-6">
          It takes 2 minutes. Our AI does the hard work for you.
        </p>
        <Link
          href="/claim"
          className="inline-block bg-navy text-white font-bold px-10 py-4 rounded-xl hover:bg-navy/80 transition-colors"
        >
          Start My Claim →
        </Link>
      </section>
    </div>
  );
}
