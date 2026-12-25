### Sfrustrowany .NET Dev | AI Engineer | Spec-Driven Architect 🔥

Zaczynałem w C# na długo przed erą AI — w czasach, gdy egzaminy z C++ pisało się na kartce, mając kompilator w głowie. Dziś traktuję modele jak radzieckie koszary w *Command & Conquer: Red Alert* – wypuszczam armię deweloperów do czarnej roboty, a sam zarządzam całą operacją ze sztabu.

#### 🧠 Jak dowożę (bez ściemy)
* **Spec-Driven AI Engineering:** Zero januszowego promptowania w stylu „zrób aplikację, żeby było super”. Najpierw stawiam elastyczną, skalowalną architekturę (**Clean Architecture, DDD, Vertical Slices, CQRS i Mediator**), rozpisuję twarde specyfikacje pod każdą funkcjonalność i dobieram narzędzia z głową – bez zrzucania atomówki na jednego psa zwiadowczego. AI realizuje mój projekt, a nie zgaduje, co ma napisać.
* **Raz a porządnie (zero gaszenia pożarów o 23:00):** Swoje mechanizmy piszę tak, żebym nie musiał logować się o 23:00 na produkcję i szukać błędów po logach. Wolę wyjebać słaby kod do kosza i napisać go od zera dobrze, niż tracić życie na pudrowanie trupa.
* **Tylko Open Source albo własny kod:** Nie zamieniam aplikacji w agregator subskrypcji, który drenuje portfel za podstawowe mechanizmy. Albo darmowe paczki OSS, albo piszę własne rozwiązania (własny Mediator to 30 linijek kodu, nie abonament). Jebać płatny boilerplate do prostych rzeczy.

#### 🦖 Co podnosi mi ciśnienie
* **Repository Pattern na EF Core:** .NET-owe betony owijające `DbContext` w `GenericRepository<T>` – jak połamanie sobie nóg tuż przed startem w maratonie. Przy pierwszej większej równoległości transakcje zaczynają się zakleszczać, a rozkminianie i łatanie tego ulepa zamienia się w naklejanie miliona plastrów na plastry.
* **Patologia OOP i rozmazana granulacja:** Bezsensowne, wielopiętrowe drzewa dziedziczenia, napuchnięte `IService` z kilkudziesięcioma metodami i choroba rozdrabniania wszystkiego, gdzie jeden feature jest rozjebany i rozmazany jak mucha na szybie po dwudziestu plikach – zamiast **Single Responsibility z CQRS i Mediatorem**, gdzie w jednym Command/Query na 50 linijek widać od A do Z, co się dzieje.
* **Kastrowanie nowoczesnego C#:** Wyłączanie `nullable` i olewanie nowości (`record`, `required`, pattern matching), bo nie chce się ruszyć głową i zrozumieć, po co najtęższe umysły z zespołu .NET i społeczność je wprowadzają. Jeśli nadal uważasz, że wyłączenie `nullable` to dobry pomysł – złap za łopatę, idź kopać rowy i nie rób więcej krzywdy tej branży.
* **Debile z biznesu:** Garnitury, które nie widzą „zysku” w unowocześnianiu aplikacji, zamiast policzyć realne straty wynikające z tego, że ze starego gówna bata nie ukręcisz i każdą prostą rzecz rzeźbi się tygodniami zamiast w kilka godzin.
