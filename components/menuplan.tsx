"use client";

import { useState } from "react";

type Meal = {
  name: string;
  description: string;
  allergens?: string[];
  isVegetarian?: boolean;
  isVegan?: boolean;
};

type DayMenu = {
  date: string;
  weekday: string;
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  dessert?: Meal;
};

const generateMenuData = (): DayMenu[] => {
  const startDate = new Date();
  const weekdays = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  
  const meals = {
    breakfast: [
      { name: "Tiroler Bauernfrühstück", description: "Bratkartoffeln mit Speck, Ei und Schnittlauch", allergens: ["Ei", "Milch"] },
      { name: "Müsli Bowl", description: "Haferflocken mit frischen Beeren und Joghurt", allergens: ["Milch", "Gluten"], isVegetarian: true },
      { name: "Eierspeis mit Kräutern", description: "Rührei mit frischen Gartenkräutern und Toast", allergens: ["Ei", "Gluten"] },
      { name: "Pancakes mit Ahornsirup", description: "Fluffige Pfannkuchen mit Butter und Sirup", allergens: ["Ei", "Milch", "Gluten"], isVegetarian: true },
      { name: "Räucherlachs Platte", description: "Mit Frischkäse, Kapern und Vollkornbrot", allergens: ["Fisch", "Milch", "Gluten"] },
      { name: "Avocado Toast", description: "Geröstetes Sauerteigbrot mit Avocado und pochiertem Ei", allergens: ["Ei", "Gluten"], isVegetarian: true },
      { name: "Käseplatte Alpin", description: "Auswahl regionaler Bergkäse mit Früchtebrot", allergens: ["Milch", "Gluten"], isVegetarian: true },
    ],
    lunch: [
      { name: "Wiener Schnitzel", description: "Kalbsschnitzel mit Petersilkartoffeln und Preiselbeeren", allergens: ["Gluten", "Ei"] },
      { name: "Kaspressknödel", description: "In Butter gebratene Käseknödel mit Sauerkraut", allergens: ["Gluten", "Milch", "Ei"], isVegetarian: true },
      { name: "Tafelspitz", description: "Gekochtes Rindfleisch mit Apfelkren und Schnittlauchsauce", allergens: ["Sellerie"] },
      { name: "Spinatknödel", description: "Mit brauner Butter und Parmesan", allergens: ["Gluten", "Milch", "Ei"], isVegetarian: true },
      { name: "Forelle Müllerin", description: "Gebratene Forelle mit Mandelbutter und Salzkartoffeln", allergens: ["Fisch", "Milch", "Nüsse"] },
      { name: "Zwiebelrostbraten", description: "Saftiger Rostbraten mit Röstzwiebeln und Bratkartoffeln", allergens: ["Gluten"] },
      { name: "Gemüse-Curry", description: "Saisonales Gemüse in Kokosmilch mit Basmatireis", isVegan: true, isVegetarian: true },
    ],
    dinner: [
      { name: "Rinderfilet", description: "Rosa gebraten mit Rotweinjus und Gemüsebouquet", allergens: ["Sellerie", "Sulfite"] },
      { name: "Zander auf Blattspinat", description: "Gebratenes Zanderfilet auf cremigem Spinat", allergens: ["Fisch", "Milch"] },
      { name: "Käsespätzle", description: "Hausgemachte Spätzle mit Bergkäse und Röstzwiebeln", allergens: ["Gluten", "Milch", "Ei"], isVegetarian: true },
      { name: "Schweinemedaillons", description: "Mit Champignonrahmsauce und Kroketten", allergens: ["Milch", "Gluten"] },
      { name: "Risotto ai Funghi", description: "Cremiges Steinpilzrisotto mit Parmesan", allergens: ["Milch"], isVegetarian: true },
      { name: "Lammkarree", description: "Mit Kräuterkruste, Ratatouille und Rosmarinjus", allergens: ["Gluten"] },
      { name: "Buddha Bowl", description: "Quinoa, geröstetes Gemüse, Hummus und Tahini-Dressing", isVegan: true, isVegetarian: true },
    ],
    dessert: [
      { name: "Kaiserschmarrn", description: "Mit Zwetschgenröster und Puderzucker", allergens: ["Gluten", "Milch", "Ei"], isVegetarian: true },
      { name: "Apfelstrudel", description: "Warmer Strudel mit Vanillesauce", allergens: ["Gluten", "Milch", "Ei"], isVegetarian: true },
      { name: "Topfenknödel", description: "Mit Butterbröseln und Erdbeerragout", allergens: ["Gluten", "Milch", "Ei"], isVegetarian: true },
      { name: "Schokoladenmousse", description: "Dunkle Schokolade mit Sahnehaube", allergens: ["Milch", "Ei"], isVegetarian: true },
      { name: "Panna Cotta", description: "Mit Waldbeerensauce", allergens: ["Milch"], isVegetarian: true },
      { name: "Germknödel", description: "Mit Vanillesauce und Mohn-Zucker", allergens: ["Gluten", "Milch", "Ei"], isVegetarian: true },
      { name: "Sorbet Variation", description: "Hausgemachte Frucht-Sorbets", isVegan: true, isVegetarian: true },
    ],
  };

  return Array.from({ length: 14 }, (_, i) => {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    
    return {
      date: date.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" }),
      weekday: weekdays[date.getDay()],
      breakfast: meals.breakfast[i % meals.breakfast.length],
      lunch: meals.lunch[i % meals.lunch.length],
      dinner: meals.dinner[i % meals.dinner.length],
      dessert: meals.dessert[i % meals.dessert.length],
    };
  });
};

export function Menuplan() {
  const [menuData] = useState(generateMenuData);
  const [selectedDay, setSelectedDay] = useState(0);
  const [viewMode, setViewMode] = useState<"list" | "week">("list");

  const currentWeek = menuData.slice(0, 7);
  const nextWeek = menuData.slice(7, 14);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">14-Tage Menüplan</h1>
          <p className="text-muted-foreground mt-1">
            Übersicht aller Mahlzeiten für die nächsten zwei Wochen
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-muted rounded-lg p-1">
            <button
              onClick={() => setViewMode("list")}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                viewMode === "list"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Liste
            </button>
            <button
              onClick={() => setViewMode("week")}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                viewMode === "week"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Woche
            </button>
          </div>
          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-success" />
          <span className="text-muted-foreground">Vegetarisch</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-muted-foreground">Vegan</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-warning" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
          <span className="text-muted-foreground">Allergene beachten</span>
        </div>
      </div>

      {viewMode === "list" ? (
        /* List View */
        <div className="space-y-6">
          {/* Week 1 */}
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">Diese Woche</h2>
            <div className="grid gap-3">
              {currentWeek.map((day, idx) => (
                <div
                  key={idx}
                  className={`bg-card border rounded-xl overflow-hidden transition-all cursor-pointer ${
                    selectedDay === idx ? "border-primary ring-1 ring-primary" : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedDay(selectedDay === idx ? -1 : idx)}
                >
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center ${
                        idx === 0 ? "bg-primary text-primary-foreground" : "bg-muted"
                      }`}>
                        <span className="text-xs font-medium">{day.weekday.slice(0, 2)}</span>
                        <span className="text-sm font-bold">{day.date.split(".")[0]}</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{day.weekday}, {day.date}</p>
                        <p className="text-sm text-muted-foreground">
                          {day.lunch.name} | {day.dinner.name}
                        </p>
                      </div>
                    </div>
                    <svg
                      className={`w-5 h-5 text-muted-foreground transition-transform ${
                        selectedDay === idx ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </div>
                  
                  {selectedDay === idx && (
                    <div className="border-t border-border p-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-muted/30">
                      <MealCard title="Frühstück" meal={day.breakfast} icon="sunrise" />
                      <MealCard title="Mittagessen" meal={day.lunch} icon="sun" />
                      <MealCard title="Abendessen" meal={day.dinner} icon="moon" />
                      {day.dessert && <MealCard title="Dessert" meal={day.dessert} icon="cake" />}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Week 2 */}
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">Nächste Woche</h2>
            <div className="grid gap-3">
              {nextWeek.map((day, idx) => (
                <div
                  key={idx + 7}
                  className={`bg-card border rounded-xl overflow-hidden transition-all cursor-pointer ${
                    selectedDay === idx + 7 ? "border-primary ring-1 ring-primary" : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedDay(selectedDay === idx + 7 ? -1 : idx + 7)}
                >
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-muted flex flex-col items-center justify-center">
                        <span className="text-xs font-medium">{day.weekday.slice(0, 2)}</span>
                        <span className="text-sm font-bold">{day.date.split(".")[0]}</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{day.weekday}, {day.date}</p>
                        <p className="text-sm text-muted-foreground">
                          {day.lunch.name} | {day.dinner.name}
                        </p>
                      </div>
                    </div>
                    <svg
                      className={`w-5 h-5 text-muted-foreground transition-transform ${
                        selectedDay === idx + 7 ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </div>
                  
                  {selectedDay === idx + 7 && (
                    <div className="border-t border-border p-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-muted/30">
                      <MealCard title="Frühstück" meal={day.breakfast} icon="sunrise" />
                      <MealCard title="Mittagessen" meal={day.lunch} icon="sun" />
                      <MealCard title="Abendessen" meal={day.dinner} icon="moon" />
                      {day.dessert && <MealCard title="Dessert" meal={day.dessert} icon="cake" />}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Week View */
        <div className="space-y-6">
          {[currentWeek, nextWeek].map((week, weekIdx) => (
            <div key={weekIdx}>
              <h2 className="text-lg font-semibold text-foreground mb-4">
                {weekIdx === 0 ? "Diese Woche" : "Nächste Woche"}
              </h2>
              <div className="overflow-x-auto">
                <div className="min-w-[900px]">
                  <div className="grid grid-cols-8 gap-2">
                    <div className="p-2" />
                    {week.map((day, idx) => (
                      <div
                        key={idx}
                        className={`p-2 text-center rounded-t-lg ${
                          idx === 0 && weekIdx === 0 ? "bg-primary text-primary-foreground" : "bg-muted"
                        }`}
                      >
                        <p className="text-xs font-medium">{day.weekday.slice(0, 2)}</p>
                        <p className="text-sm font-bold">{day.date}</p>
                      </div>
                    ))}
                  </div>
                  
                  {["Frühstück", "Mittagessen", "Abendessen", "Dessert"].map((mealType) => (
                    <div key={mealType} className="grid grid-cols-8 gap-2 mt-2">
                      <div className="p-2 flex items-center">
                        <span className="text-sm font-medium text-muted-foreground">{mealType}</span>
                      </div>
                      {week.map((day, idx) => {
                        const meal = mealType === "Frühstück" ? day.breakfast
                          : mealType === "Mittagessen" ? day.lunch
                          : mealType === "Abendessen" ? day.dinner
                          : day.dessert;
                        
                        if (!meal) return <div key={idx} className="p-2" />;
                        
                        return (
                          <div
                            key={idx}
                            className="p-2 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
                          >
                            <div className="flex items-start gap-1">
                              {meal.isVegan && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1" />}
                              {meal.isVegetarian && !meal.isVegan && <span className="w-2 h-2 rounded-full bg-success flex-shrink-0 mt-1" />}
                            </div>
                            <p className="text-xs font-medium text-foreground line-clamp-2">{meal.name}</p>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MealCard({ title, meal, icon }: { title: string; meal: Meal; icon: string }) {
  return (
    <div className="bg-card border border-border rounded-lg p-3">
      <div className="flex items-center gap-2 mb-2">
        {icon === "sunrise" && (
          <svg className="w-4 h-4 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
          </svg>
        )}
        {icon === "sun" && (
          <svg className="w-4 h-4 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
          </svg>
        )}
        {icon === "moon" && (
          <svg className="w-4 h-4 text-info" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
          </svg>
        )}
        {icon === "cake" && (
          <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m15-3.38a48.474 48.474 0 00-6-.37c-2.032 0-4.034.125-6 .37m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.17c0 .62-.504 1.124-1.125 1.124H4.125A1.125 1.125 0 013 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 016 13.12M12.265 3.11a.375.375 0 11-.53 0L12 2.845l.265.265zm-3 0a.375.375 0 11-.53 0L9 2.845l.265.265zm6 0a.375.375 0 11-.53 0L15 2.845l.265.265z" />
          </svg>
        )}
        <span className="text-xs font-medium text-muted-foreground">{title}</span>
      </div>
      <h4 className="font-medium text-foreground text-sm">{meal.name}</h4>
      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{meal.description}</p>
      <div className="flex items-center gap-2 mt-2">
        {meal.isVegan && (
          <span className="px-1.5 py-0.5 bg-primary/10 text-primary text-[10px] font-medium rounded">Vegan</span>
        )}
        {meal.isVegetarian && !meal.isVegan && (
          <span className="px-1.5 py-0.5 bg-success/10 text-success text-[10px] font-medium rounded">Vegetarisch</span>
        )}
        {meal.allergens && meal.allergens.length > 0 && (
          <span className="px-1.5 py-0.5 bg-warning/10 text-warning text-[10px] font-medium rounded">
            {meal.allergens.length} Allergene
          </span>
        )}
      </div>
    </div>
  );
}
