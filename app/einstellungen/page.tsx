"use client";

import { Sidebar } from "@/components/sidebar";
import { useState } from "react";

export default function EinstellungenPage() {
  const [notifications, setNotifications] = useState({
    shifts: true,
    news: true,
    team: false,
  });

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="lg:pl-64 pb-20 lg:pb-0">
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-2xl space-y-6">
            {/* Header */}
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Einstellungen</h1>
              <p className="text-muted-foreground mt-1">Verwalte dein Konto und Benachrichtigungen</p>
            </div>

            {/* Profile Section */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-semibold text-foreground mb-4">Profil</h2>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-xl font-medium text-foreground">MK</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">Max Kellner</p>
                  <p className="text-sm text-muted-foreground">Service</p>
                </div>
                <button className="ml-auto px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors">
                  Foto ändern
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Name</label>
                  <input
                    type="text"
                    defaultValue="Max Kellner"
                    className="w-full px-4 py-2.5 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">E-Mail</label>
                  <input
                    type="email"
                    defaultValue="m.kellner@galtenberg.at"
                    className="w-full px-4 py-2.5 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Telefon</label>
                  <input
                    type="tel"
                    defaultValue="+43 5283 1236"
                    className="w-full px-4 py-2.5 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Notifications Section */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-semibold text-foreground mb-4">Benachrichtigungen</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Schichtplan</p>
                    <p className="text-sm text-muted-foreground">Benachrichtigungen bei Schichtänderungen</p>
                  </div>
                  <button
                    onClick={() => setNotifications({ ...notifications, shifts: !notifications.shifts })}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      notifications.shifts ? "bg-primary" : "bg-muted"
                    }`}
                  >
                    <span
                      className={`absolute top-1 w-4 h-4 rounded-full bg-foreground transition-transform ${
                        notifications.shifts ? "left-7" : "left-1"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">News</p>
                    <p className="text-sm text-muted-foreground">Benachrichtigungen bei neuen Nachrichten</p>
                  </div>
                  <button
                    onClick={() => setNotifications({ ...notifications, news: !notifications.news })}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      notifications.news ? "bg-primary" : "bg-muted"
                    }`}
                  >
                    <span
                      className={`absolute top-1 w-4 h-4 rounded-full bg-foreground transition-transform ${
                        notifications.news ? "left-7" : "left-1"
                      }`}
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Team Updates</p>
                    <p className="text-sm text-muted-foreground">Benachrichtigungen bei Team-Aktivitäten</p>
                  </div>
                  <button
                    onClick={() => setNotifications({ ...notifications, team: !notifications.team })}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      notifications.team ? "bg-primary" : "bg-muted"
                    }`}
                  >
                    <span
                      className={`absolute top-1 w-4 h-4 rounded-full bg-foreground transition-transform ${
                        notifications.team ? "left-7" : "left-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Appearance Section */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-semibold text-foreground mb-4">Darstellung</h2>
              <div className="flex gap-3">
                <button className="flex-1 p-4 bg-muted border-2 border-primary rounded-lg text-center">
                  <div className="w-6 h-6 rounded-full bg-foreground mx-auto mb-2" />
                  <span className="text-sm font-medium text-foreground">Dunkel</span>
                </button>
                <button className="flex-1 p-4 bg-muted border border-border rounded-lg text-center hover:border-primary/50 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-muted-foreground mx-auto mb-2" />
                  <span className="text-sm font-medium text-muted-foreground">Hell</span>
                </button>
                <button className="flex-1 p-4 bg-muted border border-border rounded-lg text-center hover:border-primary/50 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-foreground to-muted-foreground mx-auto mb-2" />
                  <span className="text-sm font-medium text-muted-foreground">System</span>
                </button>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <button className="px-6 py-2.5 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors">
                Änderungen speichern
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
