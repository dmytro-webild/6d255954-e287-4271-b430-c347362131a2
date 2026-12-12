import { useSiteForm } from "@/components/kit/submitForm";
import { MapPin, Calendar, Plane, Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function CitiesTravelPage() {
  const form = useSiteForm();

  const confirmedCities = [
    {
      city: "New York City",
      country: "United States",
      dates: "Quarterly Hub Stop",
      status: "Available for Booking",
      rate: "From $125 / session",
    },
    {
      city: "London",
      country: "United Kingdom",
      dates: "Upcoming Travel Window",
      status: "Accepting Applications",
      rate: "From $125 / session",
    },
    {
      city: "Miami",
      country: "United States",
      dates: "Confirmed Stop",
      status: "Limited Slots",
      rate: "From $125 / session",
    },
    {
      city: "Zurich",
      country: "Switzerland",
      dates: "Dedicated Travel Request",
      status: "Request Window",
      rate: "From $750 + expenses",
    },
    {
      city: "Tokyo",
      country: "Japan",
      dates: "Dedicated Travel Request",
      status: "Request Window",
      rate: "From $750 + expenses",
    },
    {
      city: "Los Angeles",
      country: "United States",
      dates: "Quarterly Hub Stop",
      status: "Available for Booking",
      rate: "From $125 / session",
    },
  ];

  return (
    <div className="pt-24 pb-16 space-y-20 bg-[#0D0C0B] text-[#F4EFE6]">
      {/* Page Header */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="w-[var(--container)] mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D6AA58]/40 bg-[#D6AA58]/10 text-[#D6AA58] text-xs font-mono uppercase tracking-widest font-bold">
            GLOBAL TRAVEL & IN-PERSON HUB
          </div>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-[#F4EFE6] max-w-4xl">
            Cities & Travel Bookings
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed font-sans">
            Traveling in-person training (From $125/session) and dedicated travel coaching (From $750 + expenses). Request private coaching in any city worldwide.
          </p>

          <div className="pt-2">
            <button
              onClick={() => {
                const el = document.getElementById("request-city-form");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#D6AA58] text-[#0D0C0B] font-mono font-extrabold text-xs uppercase tracking-widest hover:bg-[#e2b968] transition-all shadow-lg"
            >
              <MapPin className="w-4 h-4" />
              <span>REQUEST MY CITY</span>
            </button>
          </div>
        </div>
      </section>

      {/* Confirmed Cities & Dates Grid */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="w-[var(--container)] mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F4EFE6]/10 pb-6">
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-normal text-[#F4EFE6]">
                Confirmed Hubs & Travel Windows
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Scheduled city stops for traveling 1:1 in-person sessions.
              </p>
            </div>
            <div className="px-3.5 py-1.5 rounded-full border border-[#D6AA58]/30 bg-[#D6AA58]/10 text-xs font-mono text-[#D6AA58]">
              Updated Periodically
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {confirmedCities.map((item, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-[#161412] border border-[#F4EFE6]/15 hover:border-[#D6AA58]/50 transition-all flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="p-2.5 rounded-full bg-[#D6AA58]/15 text-[#D6AA58]">
                      <MapPin className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#D6AA58]/15 text-[#D6AA58] font-bold">
                      {item.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-2xl font-normal text-[#F4EFE6]">
                      {item.city}
                    </h3>
                    <p className="text-xs font-mono text-muted-foreground">
                      {item.country}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 text-xs font-mono text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#D6AA58]" />
                      <span>{item.dates}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Plane className="w-4 h-4 text-[#D6AA58]" />
                      <span className="text-[#F4EFE6] font-semibold">{item.rate}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const el = document.getElementById("request-city-form");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full py-3 rounded-full bg-[#121110] border border-[#F4EFE6]/20 text-[#F4EFE6] hover:border-[#D6AA58] hover:text-[#D6AA58] font-mono text-xs uppercase font-bold tracking-wider transition-colors"
                >
                  Request Session in {item.city}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request My City Form Section */}
      <section id="request-city-form" className="px-4 sm:px-6 lg:px-8 py-16 bg-[#121110] border-t border-[#F4EFE6]/10">
        <div className="w-[var(--container)] mx-auto max-w-3xl space-y-10">
          <div className="space-y-4 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D6AA58]/40 bg-[#D6AA58]/10 text-[#D6AA58] text-xs font-mono uppercase tracking-widest font-bold">
              ANY CITY, ANY COUNTRY
            </div>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl font-normal text-[#F4EFE6]">
              Request Private Coaching In Your City
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              If your location is not currently listed above, submit your request below. We evaluate all travel requests based on client scope and schedule alignment.
            </p>
          </div>

          <div className="p-8 sm:p-12 rounded-3xl bg-[#161412] border border-[#D6AA58]/40 shadow-2xl relative isolate">
            {form.sent ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#D6AA58]/20 border border-[#D6AA58] text-[#D6AA58] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-2xl font-normal text-[#F4EFE6]">
                  City Request Received
                </h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                  Thank you for submitting your location details. Your request has been added to our travel route evaluation queue.
                </p>
              </div>
            ) : (
              <form onSubmit={form.onSubmit} className="space-y-6">
                {form.honeypot}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      placeholder="e.g. Singapore, Paris, Austin"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#121110] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                      Country *
                    </label>
                    <input
                      type="text"
                      name="country"
                      required
                      placeholder="e.g. France, United States, Japan"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#121110] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder=""
                      className="w-full px-4 py-3.5 rounded-xl bg-[#121110] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                      Target Dates / Timeframe
                    </label>
                    <input
                      type="text"
                      name="timeframe"
                      placeholder="e.g. Next month, October 15-20"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#121110] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                    Requested Format
                  </label>
                  <select
                    name="format"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#121110] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors"
                  >
                    <option value="in-person" className="bg-[#121110] text-[#F4EFE6]">Traveling In-Person 1:1 (From $125/session)</option>
                    <option value="dedicated-travel" className="bg-[#121110] text-[#F4EFE6]">Dedicated Travel (From $750 + expenses)</option>
                    <option value="virtual" className="bg-[#121110] text-[#F4EFE6]">Live Virtual 1:1 ($560 / 4 weeks)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                    Additional Location & Facility Notes
                  </label>
                  <textarea
                    name="notes"
                    rows={4}
                    placeholder="Describe your gym facility access (home gym, hotel, private club) and training targets..."
                    className="w-full px-4 py-3 rounded-xl bg-[#121110] border border-[#F4EFE6]/15 text-[#F4EFE6] text-sm focus:border-[#D6AA58] focus:outline-none transition-colors"
                  />
                </div>

                {form.failed && (
                  <div className="flex items-center gap-2 text-xs font-mono text-red-400 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{form.error || "Submission failed. Please check fields and try again."}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={form.sending}
                  className="w-full py-4 rounded-full bg-[#D6AA58] text-[#0D0C0B] font-mono font-extrabold text-xs uppercase tracking-widest hover:bg-[#e2b968] transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{form.sending ? "SUBMITTING REQUEST..." : "SUBMIT CITY REQUEST"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}