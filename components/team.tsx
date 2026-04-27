"use client";

import { useState } from "react";

const departments = ["Alle", "Küche", "Service", "Rezeption", "Management"];

const teamMembers = [
  {
    id: 1,
    name: "Stefan Berger",
    role: "Küchenchef",
    department: "Küche",
    email: "s.berger@galtenberg.at",
    phone: "+43 5283 1234",
    status: "online",
    image: null,
  },
  {
    id: 2,
    name: "Anna Müller",
    role: "Sous Chef",
    department: "Küche",
    email: "a.mueller@galtenberg.at",
    phone: "+43 5283 1235",
    status: "online",
    image: null,
  },
  {
    id: 3,
    name: "Max Kellner",
    role: "Servicekraft",
    department: "Service",
    email: "m.kellner@galtenberg.at",
    phone: "+43 5283 1236",
    status: "online",
    image: null,
  },
  {
    id: 4,
    name: "Lisa Bauer",
    role: "Servicekraft",
    department: "Service",
    email: "l.bauer@galtenberg.at",
    phone: "+43 5283 1237",
    status: "offline",
    image: null,
  },
  {
    id: 5,
    name: "Thomas Koch",
    role: "Koch",
    department: "Küche",
    email: "t.koch@galtenberg.at",
    phone: "+43 5283 1238",
    status: "busy",
    image: null,
  },
  {
    id: 6,
    name: "Sarah Weber",
    role: "Restaurantleiterin",
    department: "Service",
    email: "s.weber@galtenberg.at",
    phone: "+43 5283 1239",
    status: "online",
    image: null,
  },
  {
    id: 7,
    name: "Michael Huber",
    role: "Koch",
    department: "Küche",
    email: "m.huber@galtenberg.at",
    phone: "+43 5283 1240",
    status: "offline",
    image: null,
  },
  {
    id: 8,
    name: "Julia Fischer",
    role: "Rezeptionistin",
    department: "Rezeption",
    email: "j.fischer@galtenberg.at",
    phone: "+43 5283 1241",
    status: "online",
    image: null,
  },
  {
    id: 9,
    name: "Maria Hofer",
    role: "Operations Manager",
    department: "Management",
    email: "m.hofer@galtenberg.at",
    phone: "+43 5283 1242",
    status: "busy",
    image: null,
  },
  {
    id: 10,
    name: "Johann Galtenberg",
    role: "Geschäftsführer",
    department: "Management",
    email: "j.galtenberg@galtenberg.at",
    phone: "+43 5283 1200",
    status: "offline",
    image: null,
  },
];

export function Team() {
  const [activeDepartment, setActiveDepartment] = useState("Alle");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMember, setSelectedMember] = useState<number | null>(null);

  const filteredMembers = teamMembers.filter((member) => {
    const matchesDepartment = activeDepartment === "Alle" || member.department === activeDepartment;
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDepartment && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-success";
      case "busy":
        return "bg-warning";
      default:
        return "bg-muted-foreground";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "online":
        return "Online";
      case "busy":
        return "Beschäftigt";
      default:
        return "Offline";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Team</h1>
          <p className="text-muted-foreground mt-1">{teamMembers.length} Teammitglieder</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <input
          type="text"
          placeholder="Teammitglied suchen..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
        />
      </div>

      {/* Departments */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {departments.map((dept) => (
          <button
            key={dept}
            onClick={() => setActiveDepartment(dept)}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
              activeDepartment === dept
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
            }`}
          >
            {dept}
          </button>
        ))}
      </div>

      {/* Team Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMembers.map((member) => (
          <button
            key={member.id}
            onClick={() => setSelectedMember(member.id)}
            className="bg-card border border-border rounded-xl p-4 hover:border-primary/50 transition-all text-left group"
          >
            <div className="flex items-start gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-medium text-foreground">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <span
                  className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-card ${getStatusColor(
                    member.status
                  )}`}
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                  {member.name}
                </h3>
                <p className="text-sm text-muted-foreground truncate">{member.role}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2 py-0.5 bg-muted text-muted-foreground text-xs font-medium rounded-full">
                    {member.department}
                  </span>
                  <span className={`text-xs ${member.status === "online" ? "text-success" : member.status === "busy" ? "text-warning" : "text-muted-foreground"}`}>
                    {getStatusText(member.status)}
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Member Detail Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl max-w-md w-full animate-fade-in">
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                      <span className="text-xl font-medium text-foreground">
                        {teamMembers.find((m) => m.id === selectedMember)?.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                    <span
                      className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-card ${getStatusColor(
                        teamMembers.find((m) => m.id === selectedMember)?.status || ""
                      )}`}
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">
                      {teamMembers.find((m) => m.id === selectedMember)?.name}
                    </h2>
                    <p className="text-muted-foreground">
                      {teamMembers.find((m) => m.id === selectedMember)?.role}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  <span className="text-sm text-foreground">
                    {teamMembers.find((m) => m.id === selectedMember)?.email}
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  <span className="text-sm text-foreground">
                    {teamMembers.find((m) => m.id === selectedMember)?.phone}
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                  </svg>
                  <span className="text-sm text-foreground">
                    {teamMembers.find((m) => m.id === selectedMember)?.department}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button className="flex-1 py-2.5 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                  </svg>
                  Nachricht
                </button>
                <button className="py-2.5 px-4 bg-muted text-foreground font-medium rounded-lg hover:bg-muted/80 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
