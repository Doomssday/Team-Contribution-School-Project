### Installatie & Starten
Het project is zo geconfigureerd dat je met één commando zowel de frontend(react + typescript) als de backend(c# + ASP.NET Core) kunt opstarten.

Open je terminal.
   ```bash
   cd MyFrontend
   ```
   ```bash
   npm install
   ```
   ```bash
   npm run dev
   ```

### Contributie
#### Remco
- Event page frontend (admin en user side)
- Event page backend
- Navbar
- Contact page
- Router ingesteld
- Error pages (als je niet bent ingelogd of als de site niet bestaat of als je al bent ingelogd en weer wilt inloggen)

#### Kynan
- Frontend
   -homepage (ingelogd en niet ingelogd met bijbehoorende typescript en css modules)
    -stickynotes,calender,youre events
   -texting page(met bijbehoorende typescript en css modules)
    -send new texts and recieve new texts
-backend
   -texting endpoints
    -controller met bijbehoordende models, interface en repository 
   -geholpen bij teamgenoten (bijvorrbeeld bij Aymen)
  
#### Aymen
- Frontend:
   - De Calendar pagina
   - De add event pagina (in de calendar)
   - De delete event pagina (in de calendar)
   - De edit event pagina (in de calendar)
   - De about us pagina
   - Betreft de bestanden in volgende folders: MyFrontend/src/calendar, CalendarTypes in MyFrontend/interfaces, CalendarContext in MyFrontend/src/context en MyFrontend/src/about
- Backend:
   - Calendar controller gemaakt en opgezet met alle methodes behalve GetCalendarCurrentDay()
   - Calendar repository gemaakt en opgezet met interface ICalendarRepository
   - CalendarDTO en Calendar model
   - CalendarService en interface gemaakt alleen de methode GetEventsForCurrentDay niet gemaakt
   - DatabaseService aangemaakt en IDatabaseService interface

#### Richard
- Ontwierp en implementeerde het logo in de navbar & browser-tab (front-end).
- Ontwikkelde de inlogpagina (front-end & back-end).
- Ontwikkelde de registratiepagina voor beheerders (front-end & back-end).
- Implementeerde de AuthContext (front-end & back-end).
- Richtte de AppDBContext en de User-entity in (back-end).
- Ontwierp en implementeerde het merendeel van de CSS voor de vernieuwde homepagina (frontend, niet-ingelogde omgeving).
- Bugfixes: verholp het uitklappen van de footer en verbeterde de responsieve layout van Contact.css.
  
