"use client";

import { useState } from "react";

export function Reservation() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Vielen Dank für Ihre Reservierungsanfrage! Wir melden uns in Kürze bei Ihnen.");
  };

  return (
    <section id="reservation" className="bg-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left Column - Info */}
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Reservierung
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-4xl font-light text-foreground md:text-5xl">
              <span className="text-balance">Reservieren Sie Ihren Tisch</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Sichern Sie sich einen Platz für ein unvergessliches kulinarisches
              Erlebnis. Für Gruppen ab 8 Personen bitten wir um telefonische
              Reservierung.
            </p>

            <div className="mt-12 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <svg
                    className="h-5 w-5 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Öffnungszeiten</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Dienstag - Sonntag: 12:00 - 14:30 & 18:00 - 22:00
                    <br />
                    Montag: Ruhetag
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <svg
                    className="h-5 w-5 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Telefon</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    +43 5337 62000
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <svg
                    className="h-5 w-5 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Adresse</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Galtenberg 15
                    <br />
                    6236 Alpbach, Tirol
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="rounded-2xl bg-card p-8 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-foreground"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="mt-2 block w-full rounded-lg border-0 bg-muted px-4 py-3 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                    placeholder="Ihr Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground"
                  >
                    E-Mail
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="mt-2 block w-full rounded-lg border-0 bg-muted px-4 py-3 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                    placeholder="ihre@email.at"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-foreground"
                >
                  Telefon
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="mt-2 block w-full rounded-lg border-0 bg-muted px-4 py-3 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                  placeholder="+43 ..."
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <div>
                  <label
                    htmlFor="date"
                    className="block text-sm font-medium text-foreground"
                  >
                    Datum
                  </label>
                  <input
                    type="date"
                    id="date"
                    required
                    className="mt-2 block w-full rounded-lg border-0 bg-muted px-4 py-3 text-foreground focus:ring-2 focus:ring-primary"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label
                    htmlFor="time"
                    className="block text-sm font-medium text-foreground"
                  >
                    Uhrzeit
                  </label>
                  <select
                    id="time"
                    required
                    className="mt-2 block w-full rounded-lg border-0 bg-muted px-4 py-3 text-foreground focus:ring-2 focus:ring-primary"
                    value={formData.time}
                    onChange={(e) =>
                      setFormData({ ...formData, time: e.target.value })
                    }
                  >
                    <option value="">Auswählen</option>
                    <option value="12:00">12:00</option>
                    <option value="12:30">12:30</option>
                    <option value="13:00">13:00</option>
                    <option value="13:30">13:30</option>
                    <option value="18:00">18:00</option>
                    <option value="18:30">18:30</option>
                    <option value="19:00">19:00</option>
                    <option value="19:30">19:30</option>
                    <option value="20:00">20:00</option>
                    <option value="20:30">20:30</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="guests"
                    className="block text-sm font-medium text-foreground"
                  >
                    Personen
                  </label>
                  <select
                    id="guests"
                    required
                    className="mt-2 block w-full rounded-lg border-0 bg-muted px-4 py-3 text-foreground focus:ring-2 focus:ring-primary"
                    value={formData.guests}
                    onChange={(e) =>
                      setFormData({ ...formData, guests: e.target.value })
                    }
                  >
                    {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "Person" : "Personen"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-foreground"
                >
                  Besondere Wünsche
                </label>
                <textarea
                  id="message"
                  rows={3}
                  className="mt-2 block w-full rounded-lg border-0 bg-muted px-4 py-3 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                  placeholder="Allergien, besondere Anlässe, etc."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-primary py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Tisch reservieren
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
