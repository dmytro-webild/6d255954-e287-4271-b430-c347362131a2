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
    <div className="pt-24 pb-16 space-y-20">
      {/* Page Header */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="w-[var(--container)] mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#244BE8]/40 bg-[#244BE8]/10 text-[#244BE8] text-xs font-mono uppercase tracking-widest font-semibold">
            GLOBAL TRAVEL & IN-PERSON HUB
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground max-w-4xl">
            Cities & Travel Bookings
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Traveling in-person training (From $125/session) and dedicated travel coaching (From $750 + expenses). Request private coaching in any city worldwide.
          </p>

          <div className="pt-2">
            <button
              onClick={() => {
                const el = document.getElementById("request-city-form");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#244BE8] text-white font-medium hover:bg-[#1f40cd] transition-all shadow-lg shadow-[#244BE8]/30"
            >
              <MapPin className="w-5 h-5" />
              <span>Request My City</span>
            </button>
          </div>
        </div>
      </section>

      {/* Confirmed Cities & Dates Grid */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="w-[var(--container)] mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/40 pb-6">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground">
                Confirmed Hubs & Travel Windows
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Scheduled city stops for traveling 1:1 in-person sessions.
              </p>
            </div>
            <div className="px-3.5 py-1.5 rounded-full border border-[#244BE8]/30 bg-[#244BE8]/10 text-xs font-mono text-[#244BE8]">
              Updated Periodically
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {confirmedCities.map((item, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-card border border-border/50 hover:border-[#244BE8]/50 transition-all flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="p-2.5 rounded-xl bg-[#244BE8]/10 text-[#244BE8]">
                      <MapPin className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded bg-[#244BE8]/15 text-[#244BE8] font-semibold">
                      {item.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl font-bold text-foreground">
                      {item.city}
                    </h3>
                    <p className="text-xs font-mono text-muted-foreground">
                      {item.country}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 text-xs font-mono text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#244BE8]" />
                      <span>{item.dates}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Plane className="w-4 h-4 text-[#244BE8]" />
                      <span className="text-foreground font-semibold">{item.rate}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const el = document.getElementById("request-city-form");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full py-3 rounded-xl bg-background border border-foreground/20 text-foreground hover:border-[#244BE8] hover:text-[#244BE8] font-medium text-xs font-mono transition-colors"
                >
                  Request Session in {item.city}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request My City Form Section */}
      <section id="request-city-form" className="px-4 sm:px-6 lg:px-8 py-16 bg-[#14161f] border-t border-border/30">
        <div className="w-[var(--container)] mx-auto max-w-3xl space-y-10">
          <div className="space-y-4 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#244BE8]/40 bg-[#244BE8]/10 text-[#244BE8] text-xs font-mono uppercase tracking-widest font-semibold">
              ANY CITY, ANY COUNTRY
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-foreground">
              Request Private Coaching In Your City
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              If your location is not currently listed above, submit your request below. We evaluate all travel requests based on client scope and schedule alignment.
            </p>
          </div>

          <div className="p-8 sm:p-12 rounded-3xl bg-card border border-[#244BE8]/40 shadow-2xl relative isolate">
            {form.sent ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#244BE8]/20 border border-[#244BE8] text-[#244BE8] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground">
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
                      className="w-full px-4 py-3.5 rounded-xl bg-background border border-border text-foreground text-sm focus:border-[#244BE8] focus:outline-none transition-colors"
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
                      className="w-full px-4 py-3.5 rounded-xl bg-background border border-border text-foreground text-sm focus:border-[#244BE8] focus:outline-none transition-colors"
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
                      className="w-full px-4 py-3.5 rounded-xl bg-background border border-border text-foreground text-sm focus:border-[#244BE8] focus:outline-none transition-colors"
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
                      className="w-full px-4 py-3.5 rounded-xl bg-background border border-border text-foreground text-sm focus:border-[#244BE8] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                    Requested Format
                  </label>
                  <select
                    name="format"
                    className="w-full px-4 py-3.5 rounded-xl bg-background border border-border text-foreground text-sm focus:border-[#244BE8] focus:outline-none transition-colors"
                  >
                    <option value="in-person">Traveling In-Person 1:1 (From $125/session)</option>
                    <option value="dedicated-travel">Dedicated Travel (From $750 + expenses)</option>
                    <option value="virtual">Live Virtual 1:1 ($560 / 4 weeks)</option>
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
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground text-sm focus:border-[#244BE8] focus:outline-none transition-colors"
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
                  className="w-full py-4 rounded-full bg-[#244BE8] text-white font-medium text-base hover:bg-[#1f40cd] transition-all shadow-lg shadow-[#244BE8]/30 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{form.sending ? "Submitting Request..." : "Submit City Request"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
