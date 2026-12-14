/* Planner UI: couples manage their wedding here. Same-origin calls against /api/v1. */
(() => {
  "use strict";

  const TOKEN_KEY = "wp_token";
  const SLUG_KEY = "wp_slug";
  const LANG_KEY = "wp_lang";

  const LANG_NAMES = { nl: "Nederlands", fr: "Français", en: "English" };

  /* UI strings. Adding a language: add a dictionary here, a locale code in
     config/wedding.php, an option in index.html and langOptions below. */
  const I18N = {
    en: {
      "nav.wedding": "Wedding", "nav.households": "Households", "nav.guests": "Guests", "nav.groups": "Groups", "nav.messages": "Messages", "nav.photos": "Photos", "nav.tasks": "Tasks",
      "nav.events": "Events", "nav.seating": "Seating", "nav.moodboard": "Moodboard",
      "nav.notes": "Notes", "nav.budget": "Budget", "nav.vendors": "Vendors", "nav.registry": "Registry",
      "notes.title": "Notes", "notes.add": "Add note", "notes.ph": "Write a note…",
      "notes.urlPh": "Link (optional)…", "notes.edit": "Edit", "notes.saved": "Note saved",
      "notes.empty": "No notes yet.", "notes.confirmDel": "Delete note?", "notes.added": "Note added",
      "budget.title": "Budget", "budget.category": "Category", "budget.item": "Item",
      "budget.estimated": "Estimated", "budget.actual": "Actual", "budget.vendor": "Vendor",
      "budget.noVendor": "No vendor", "budget.paid": "Paid", "budget.unpaid": "Unpaid",
      "budget.markPaid": "Mark paid", "budget.markUnpaid": "Mark unpaid",
      "budget.add": "Add item", "budget.added": "Item added", "budget.saved": "Item saved",
      "budget.empty": "No budget items yet.", "budget.confirmDel": "Delete this budget item?",
      "budget.edit": "Edit", "budget.totalEstimated": "Total estimated",
      "budget.totalActual": "Total actual", "budget.remaining": "Remaining",
      "budget.payments": "Payments", "budget.managePayments": "Manage payments",
      "budget.addPayment": "Add payment", "budget.paymentAmount": "Amount",
      "budget.paymentDate": "Date", "budget.paymentNote": "Note (optional)",
      "budget.paymentAdded": "Payment added", "budget.paymentConfirmDel": "Delete this payment?",
      "budget.noPayments": "No payments yet.", "budget.remainingShort": "remaining",
      "vendors.title": "Vendors", "vendors.category": "Category", "vendors.contact": "Contact",
      "vendors.status": "Status", "vendors.status_contacted": "Contacted",
      "vendors.status_booked": "Booked", "vendors.status_paid": "Paid",
      "vendors.cost": "Cost", "vendors.notes": "Notes",
      "vendors.add": "Add vendor", "vendors.added": "Vendor added", "vendors.saved": "Vendor saved",
      "vendors.empty": "No vendors yet.", "vendors.confirmDel": "Delete this vendor?",
      "vendors.edit": "Edit",
      "registry.title": "Gift registry",
      "registry.hint": "Guests see this list on their RSVP page and can claim a gift so others know it is taken.",
      "registry.name": "Gift", "registry.description": "Description", "registry.url": "Link",
      "registry.price": "Price", "registry.add": "Add gift", "registry.added": "Gift added",
      "registry.saved": "Gift saved", "registry.empty": "No gifts added yet.",
      "registry.confirmDel": "Delete this gift?", "registry.edit": "Edit",
      "registry.claimedBy": "Claimed by", "registry.unclaimed": "Not claimed yet",
      "nav.invitation": "Invitation",
      "topbar.account": "Account",
      "account.title": "Account", "account.current": "Current password", "account.new": "New password",
      "account.confirm": "Repeat new password", "account.saved": "Password changed",
      "account.mismatch": "New passwords do not match",
      "topbar.logout": "Log out",
      "login.tagline": "Log in to manage your wedding.",
      "login.email": "Email", "login.password": "Password", "login.submit": "Log in",
      "login.failed": "Login failed",
      "session.expired": "Session expired",
      "common.loading": "Loading…", "common.save": "Save", "common.add": "Add",
      "common.delete": "Delete", "common.saved": "Saved", "common.added": "Added",
      "common.copied": "Copied", "common.name": "Name", "common.email": "Email",
      "common.address": "Address", "common.title": "Title", "common.location": "Location",
      "common.description": "Description", "common.of": "of", "common.yes": "yes",
      "common.no": "no", "common.cancel": "Cancel",
      "wedding.title": "Wedding settings", "wedding.slug": "Slug",
      "wedding.date": "Wedding date", "wedding.timezone": "Timezone",
      "wedding.venueName": "Venue name", "wedding.venueAddress": "Venue address",
      "guests.attending": "attending", "guests.declined": "declined",
      "guests.pending": "pending", "guests.households": "households",
      "guests.hhTitle": "Households & invites", "guests.colGuests": "Guests",
      "guests.dietMsgTitle": "Guest messages", "guests.noDietMsg": "No messages from guests yet.",
      "messages.meta": "RSVP updated",
      "photos.title": "Guest photos",
      "photos.empty": "No photos from guests yet.",
      "photos.hidden": "Hidden",
      "photos.show": "Show",
      "photos.hide": "Hide",
      "photos.open": "Open",
      "guests.colContact": "Contact", "guests.colRsvpLink": "RSVP link",
      "guests.allHH": "All households",
      "guests.colLang": "Language", "guests.language": "Language",
      "guests.noHH": "No households yet.", "guests.optin": "invite by email",
      "guests.hhAdd": "Add household", "guests.inviteBtn": "Invite",
      "guests.confirmDelHH": "Delete household and its guests?",
      "guests.hhAdded": "Household added", "guests.hhSaved": "Household saved",
      "guests.editBtn": "Edit",
      "guests.guestsTitle": "Guests", "guests.firstName": "First name",
      "guests.lastName": "Last name", "guests.colHousehold": "Household",
      "guests.colGroup": "Group", "guests.colRsvp": "RSVP",
      "guests.colDietary": "Dietary", "guests.child": "child",
      "guests.notes": "Notes", "guests.guestAdd": "Add guest",
      "guests.noGuests": "No guests yet.", "guests.confirmDelG": "Delete guest?",
      "guests.guestAdded": "Guest added",
      "guests.groupsTitle": "Groups", "guests.groupName": "Group name",
      "guests.groupAdd": "Add group", "guests.noGroups": "No groups yet.",
      "guests.groupAdded": "Group added", "guests.confirmDelGr": "Delete group?",
      "guests.inviteFor": "Invite for",
      "guests.inviteHelp": "Send this link (or the QR) to the household. It opens their personal RSVP page.",
      "guests.copyLink": "Copy link",
      "guests.emailInvite": "Email invite",
      "guests.emailInviteOk": "Emailed",
      "guests.emailInviteErr": "No email address, or invite by email is off",
      "guests.guestsBtn": "Guests",
      "guests.guestsOfHH": "Guests of :name",
      "guests.emailInviteConfirm": "Send the invite email to :name?",
      "guests.emailInviteAll": "Email all invites",
      "guests.emailInviteAllConfirm": "Send invite emails to all households that have one enabled?",
      "invitation.emailAt": "Send invite emails at",
      "invitation.emailSendNow": "Send now",
      "invitation.emailSentAt": "Sent at",
      "invitation.emailCount": "Sent {s} of {t} households",
      "invitation.emailToast": "Invite emails sent",
      "invitation.emailFailed": "{p} send(s) failed, try again",
      "invitation.emailText": "Invite email text",
      "invitation.emailTextHint": "Replaces the standard invite email for this language. Placeholders: {name} (household), {link} (personal page), {date} (reply by). The button and the link are added automatically. Empty means the standard text.",
      "common.linkPrompt": "Link URL",
      "tasks.title": "Tasks", "tasks.f_all": "all", "tasks.f_todo": "to do",
      "tasks.f_doing": "doing", "tasks.f_done": "done",
      "tasks.due": "Due", "tasks.priority": "Priority", "tasks.status": "Status",
      "tasks.done": "Done", "tasks.reopen": "Reopen", "tasks.nothing": "Nothing here.",
      "tasks.dueDate": "Due date", "tasks.taskAdd": "Add task",
      "tasks.taskAdded": "Task added", "tasks.completed": "Completed",
      "events.daySchedule": "Day schedule", "events.colStarts": "Starts",
      "events.colEnds": "Ends", "events.startsAt": "Starts at",
      "events.endsAt": "Ends at", "events.noEvents": "No events yet.",
      "events.evAdd": "Add event", "events.confirmDelE": "Delete event?",
      "events.evAdded": "Event added",
      "seating.title": "Seating", "seating.tables": "tables",
      "seating.seated": "seated", "seating.unseated": "unseated",
      "seating.empty": "empty", "seating.full": "full",
      "seating.assignGuest": "Assign guest…", "seating.seat": "Seat",
      "seating.noTables": "No tables yet.", "seating.capacity": "Capacity",
      "seating.tableAdd": "Add table", "seating.pickGuest": "Pick a guest first",
      "seating.tableAdded": "Table added", "seating.confirmDel": "Delete this table? Guests seated here become unseated.",
      "moodboard.title": "Moodboard",
      "moodboard.styleHint": "RSVP pages take their colors and header image from this board.",
      "moodboard.headerBtn": "Header", "moodboard.addColor": "Add color",
      "moodboard.dropHint": "Drag images here or paste them from the clipboard (Ctrl+V).",
      "moodboard.addImages": "Choose images",
      "moodboard.orUrl": "…or add an image URL:",
      "moodboard.addUrl": "Add URL",
      "moodboard.empty": "Empty moodboard.",
      "moodboard.uploading": "Uploading {n} image(s)…",
      "moodboard.uploaded": "{n} image(s) added",
      "moodboard.badFile": "Skipped: not an image",
      "moodboard.noStorage": "No storage configured. Image uploads are disabled. Set one up in Storage settings.",
      "moodboard.confirmDel": "Delete item?",
      "invitation.title": "Invitation page", "invitation.published": "Published",
      "invitation.guestsSee": "guests see this content on their personal RSVP link (see Guests tab)",
      "invitation.slug": "Page slug (public URL)", "invitation.dresscode": "Dress code",
      "invitation.headline": "Headline", "invitation.intro": "Intro",
      "invitation.story": "Story",
      "invitation.langHint": "Guests read these texts in their own language. Missing translations fall back to Dutch.",
      "nav.storage": "Storage",
      "storage.title": "Storage", "storage.driver": "Storage type",
      "storage.hint": "All wedding media (moodboard images now, guest photos later) is stored here. Remote storage is streamed through the app, so private buckets work too.",
      "storage.notConfigured": "No storage provider configured yet. File uploads are disabled until you choose and save one below.",
      "storage.choose": "Choose a storage provider",
      "storage.test": "Test connection", "storage.testOk": "Connection works. Probe file written, read back and removed.",
      "storage.testFail": "Test failed", "storage.saved": "Storage saved",
      "storage.tested": "Last tested", "storage.never": "not yet",
      "storage.copiedToast": "file(s) copied to the new storage",
      "invitation.scheduleHelp": "Schedule (one per line: time|label)",
      "invitation.schedulePh": "14:00|Ceremony\n15:00|Drinks",
      "invitation.rsvpBefore": "RSVP before",
      "invitation.rsvpClosesAt": "Hide RSVP form after",
      "invitation.photosVisibleFrom": "Show photo upload from",
      "invitation.heroImage": "Hero image or video (jpg/png/webp/mp4/webm, max 24 MB)",
      "invitation.heroVideoHint": "A video loops silently behind the invitation header.",
      "invitation.publishNow": "Publish now", "invitation.unpublish": "Unpublish",
      "invitation.invSaved": "Invitation saved",
      "invitation.publishedToast": "Published", "invitation.unpublishedToast": "Unpublished",
    },
    nl: {
      "nav.wedding": "Bruiloft", "nav.households": "Huishoudens", "nav.guests": "Gasten", "nav.groups": "Groepen", "nav.messages": "Berichten", "nav.photos": "Foto's", "nav.tasks": "Taken",
      "nav.events": "Programma", "nav.seating": "Tafels", "nav.moodboard": "Moodboard",
      "nav.notes": "Notities", "nav.budget": "Budget", "nav.vendors": "Leveranciers", "nav.registry": "Verlanglijst",
      "notes.title": "Notities", "notes.add": "Notitie toevoegen", "notes.ph": "Schrijf een notitie…",
      "notes.urlPh": "Link (optioneel)…", "notes.edit": "Bewerken", "notes.saved": "Notitie opgeslagen",
      "notes.empty": "Nog geen notities.", "notes.confirmDel": "Notitie verwijderen?", "notes.added": "Notitie toegevoegd",
      "budget.title": "Budget", "budget.category": "Categorie", "budget.item": "Post",
      "budget.estimated": "Geschat", "budget.actual": "Werkelijk", "budget.vendor": "Leverancier",
      "budget.noVendor": "Geen leverancier", "budget.paid": "Betaald", "budget.unpaid": "Niet betaald",
      "budget.markPaid": "Markeer betaald", "budget.markUnpaid": "Markeer niet betaald",
      "budget.add": "Post toevoegen", "budget.added": "Post toegevoegd", "budget.saved": "Post opgeslagen",
      "budget.empty": "Nog geen budgetposten.", "budget.confirmDel": "Deze budgetpost verwijderen?",
      "budget.edit": "Bewerken", "budget.totalEstimated": "Totaal geschat",
      "budget.totalActual": "Totaal werkelijk", "budget.remaining": "Resterend",
      "budget.payments": "Betalingen", "budget.managePayments": "Betalingen beheren",
      "budget.addPayment": "Betaling toevoegen", "budget.paymentAmount": "Bedrag",
      "budget.paymentDate": "Datum", "budget.paymentNote": "Notitie (optioneel)",
      "budget.paymentAdded": "Betaling toegevoegd", "budget.paymentConfirmDel": "Deze betaling verwijderen?",
      "budget.noPayments": "Nog geen betalingen.", "budget.remainingShort": "nog te betalen",
      "vendors.title": "Leveranciers", "vendors.category": "Categorie", "vendors.contact": "Contact",
      "vendors.status": "Status", "vendors.status_contacted": "Benaderd",
      "vendors.status_booked": "Geboekt", "vendors.status_paid": "Betaald",
      "vendors.cost": "Kosten", "vendors.notes": "Notities",
      "vendors.add": "Leverancier toevoegen", "vendors.added": "Leverancier toegevoegd",
      "vendors.saved": "Leverancier opgeslagen", "vendors.empty": "Nog geen leveranciers.",
      "vendors.confirmDel": "Deze leverancier verwijderen?", "vendors.edit": "Bewerken",
      "registry.title": "Verlanglijst",
      "registry.hint": "Gasten zien deze lijst op hun RSVP-pagina en kunnen een cadeau claimen, zodat anderen weten dat het al gekozen is.",
      "registry.name": "Cadeau", "registry.description": "Omschrijving", "registry.url": "Link",
      "registry.price": "Prijs", "registry.add": "Cadeau toevoegen", "registry.added": "Cadeau toegevoegd",
      "registry.saved": "Cadeau opgeslagen", "registry.empty": "Nog geen cadeaus toegevoegd.",
      "registry.confirmDel": "Dit cadeau verwijderen?", "registry.edit": "Bewerken",
      "registry.claimedBy": "Geclaimd door", "registry.unclaimed": "Nog niet geclaimd",
      "nav.invitation": "Uitnodiging",
      "topbar.account": "Account",
      "account.title": "Account", "account.current": "Huidig wachtwoord", "account.new": "Nieuw wachtwoord",
      "account.confirm": "Herhaal nieuw wachtwoord", "account.saved": "Wachtwoord gewijzigd",
      "account.mismatch": "Nieuwe wachtwoorden komen niet overeen",
      "topbar.logout": "Uitloggen",
      "login.tagline": "Log in om je bruiloft te beheren.",
      "login.email": "E-mail", "login.password": "Wachtwoord", "login.submit": "Inloggen",
      "login.failed": "Inloggen mislukt",
      "session.expired": "Sessie verlopen",
      "common.loading": "Laden…", "common.save": "Opslaan", "common.add": "Toevoegen",
      "common.delete": "Verwijderen", "common.saved": "Opgeslagen",
      "common.added": "Toegevoegd", "common.copied": "Gekopieerd",
      "common.name": "Naam", "common.email": "E-mail", "common.address": "Adres",
      "common.title": "Titel", "common.location": "Locatie",
      "common.description": "Omschrijving", "common.of": "van", "common.yes": "ja",
      "common.no": "nee", "common.cancel": "Annuleren",
      "wedding.title": "Bruiloftsinstellingen", "wedding.slug": "Slug",
      "wedding.date": "Trouwdatum", "wedding.timezone": "Tijdzone",
      "wedding.venueName": "Locatienaam", "wedding.venueAddress": "Locatieadres",
      "guests.attending": "aanwezig", "guests.declined": "afgezegd",
      "guests.pending": "open", "guests.households": "huishoudens",
      "guests.hhTitle": "Huishoudens & uitnodigingen", "guests.colGuests": "Gasten",
      "guests.dietMsgTitle": "Berichten van gasten", "guests.noDietMsg": "Nog geen berichten van gasten.",
      "messages.meta": "RSVP bijgewerkt",
      "photos.title": "Gastfoto's",
      "photos.empty": "Nog geen foto's van gasten.",
      "photos.hidden": "Verborgen",
      "photos.show": "Tonen",
      "photos.hide": "Verbergen",
      "photos.open": "Openen",
      "guests.colContact": "Contact", "guests.colRsvpLink": "RSVP-link",
      "guests.allHH": "Alle huishoudens",
      "guests.colLang": "Taal", "guests.language": "Taal",
      "guests.noHH": "Nog geen huishoudens.", "guests.optin": "uitnodigen per e-mail",
      "guests.hhAdd": "Huishouden toevoegen", "guests.inviteBtn": "Uitnodiging",
      "guests.confirmDelHH": "Huishouden en gasten verwijderen?",
      "guests.hhAdded": "Huishouden toegevoegd",
      "guests.editBtn": "Bewerken", "guests.hhSaved": "Huishouden opgeslagen",
      "guests.guestsTitle": "Gasten", "guests.firstName": "Voornaam",
      "guests.lastName": "Achternaam", "guests.colHousehold": "Huishouden",
      "guests.colGroup": "Groep", "guests.colRsvp": "RSVP",
      "guests.colDietary": "Dieet", "guests.child": "kind",
      "guests.notes": "Notities", "guests.guestAdd": "Gast toevoegen",
      "guests.noGuests": "Nog geen gasten.", "guests.confirmDelG": "Gast verwijderen?",
      "guests.guestAdded": "Gast toegevoegd",
      "guests.groupsTitle": "Groepen", "guests.groupName": "Groepsnaam",
      "guests.groupAdd": "Groep toevoegen", "guests.noGroups": "Nog geen groepen.",
      "guests.groupAdded": "Groep toegevoegd", "guests.confirmDelGr": "Groep verwijderen?",
      "guests.inviteFor": "Uitnodiging voor",
      "guests.inviteHelp": "Stuur deze link (of de QR) naar het huishouden. Hij opent hun persoonlijke RSVP-pagina.",
      "guests.copyLink": "Link kopiëren",
      "guests.emailInvite": "Verstuur per e-mail",
      "guests.emailInviteOk": "Gemaild",
      "guests.emailInviteErr": "Geen e-mailadres, of uitnodigen per e-mail staat uit",
      "guests.guestsBtn": "Gasten",
      "guests.guestsOfHH": "Gasten van :name",
      "guests.emailInviteConfirm": "Uitnodiging per e-mail sturen naar :name?",
      "guests.emailInviteAll": "Alles per e-mail versturen",
      "guests.emailInviteAllConfirm": "Uitnodigingen per e-mail sturen naar alle huishoudens waar dat aan staat?",
      "invitation.emailAt": "Uitnodigingen per e-mail om",
      "invitation.emailSendNow": "Nu versturen",
      "invitation.emailSentAt": "Verstuurd om",
      "invitation.emailCount": "{s} van {t} huishoudens verstuurd",
      "invitation.emailToast": "Uitnodigingen verstuurd per e-mail",
      "invitation.emailFailed": "{p} versturing(en) mislukt, probeer opnieuw",
      "invitation.emailText": "Uitnodigingstekst per e-mail",
      "invitation.emailTextHint": "Vervangt de standaard uitnodigingsmail voor deze taal. Placeholders: {name} (huishoudnaam), {link} (persoonlijke pagina), {date} (reactie uiterlijk). De knop en de link worden automatisch toegevoegd. Leeg betekent de standaardtekst.",
      "common.linkPrompt": "URL van de link",
      "tasks.title": "Taken", "tasks.f_all": "alle", "tasks.f_todo": "te doen",
      "tasks.f_doing": "bezig", "tasks.f_done": "klaar",
      "tasks.due": "Deadline", "tasks.priority": "Prioriteit", "tasks.status": "Status",
      "tasks.done": "Klaar", "tasks.reopen": "Heropen", "tasks.nothing": "Niets hier.",
      "tasks.dueDate": "Deadline", "tasks.taskAdd": "Taak toevoegen",
      "tasks.taskAdded": "Taak toegevoegd", "tasks.completed": "Voltooid",
      "events.daySchedule": "Dagplanning", "events.colStarts": "Begint",
      "events.colEnds": "Eindigt", "events.startsAt": "Begint om",
      "events.endsAt": "Eindigt om", "events.noEvents": "Nog geen items.",
      "events.evAdd": "Item toevoegen", "events.confirmDelE": "Item verwijderen?",
      "events.evAdded": "Item toegevoegd",
      "seating.title": "Tafelindeling", "seating.tables": "tafels",
      "seating.seated": "geplaatst", "seating.unseated": "niet geplaatst",
      "seating.empty": "leeg", "seating.full": "vol",
      "seating.assignGuest": "Gast kiezen…", "seating.seat": "Plaats",
      "seating.noTables": "Nog geen tafels.", "seating.capacity": "Capaciteit",
      "seating.tableAdd": "Tafel toevoegen", "seating.pickGuest": "Kies eerst een gast",
      "seating.tableAdded": "Tafel toegevoegd",
      "seating.confirmDel": "Deze tafel verwijderen? Gasten die hier zitten worden niet-geplaatst.",
      "moodboard.title": "Moodboard",
      "moodboard.styleHint": "RSVP-pagina's nemen kleuren en de headerafbeelding automatisch van dit bord over.",
      "moodboard.headerBtn": "Header", "moodboard.addColor": "Kleur toevoegen",
      "moodboard.dropHint": "Sleep afbeeldingen hierheen of plak ze vanaf het klembord (Ctrl+V).",
      "moodboard.addImages": "Afbeeldingen kiezen",
      "moodboard.orUrl": "…of voeg een afbeeldings-URL toe:",
      "moodboard.addUrl": "URL toevoegen",
      "moodboard.empty": "Leeg moodboard.",
      "moodboard.uploading": "{n} afbeelding(en) uploaden…",
      "moodboard.uploaded": "{n} afbeelding(en) toegevoegd",
      "moodboard.badFile": "Overgeslagen: geen afbeelding",
      "moodboard.noStorage": "Geen opslag ingesteld. Uploaden van afbeeldingen is uitgeschakeld. Stel dit in bij Opslag.",
      "moodboard.confirmDel": "Item verwijderen?",
      "invitation.title": "Uitnodigingspagina", "invitation.published": "Gepubliceerd",
      "invitation.guestsSee": "gasten zien deze inhoud op hun persoonlijke RSVP-link (zie tab Gasten)",
      "invitation.slug": "Slug (publieke URL)", "invitation.dresscode": "Dresscode",
      "invitation.headline": "Kop", "invitation.intro": "Intro",
      "invitation.story": "Verhaal",
      "invitation.langHint": "Gasten lezen deze teksten in hun eigen taal. Ontbreekt een vertaling, dan zien ze de Nederlandse tekst.",
      "nav.storage": "Opslag",
      "storage.title": "Opslag", "storage.driver": "Opslagtype",
      "storage.hint": "Alle media (nu moodboard-afbeeldingen, later gastfoto's) wordt hier bewaard. Bij externe opslag streamt de app ze door, zodat ook privé-buckets werken.",
      "storage.notConfigured": "Nog geen opslag ingesteld. Uploaden is uitgeschakeld totdat je hieronder een provider kiest en opslaat.",
      "storage.choose": "Kies een opslagprovider",
      "storage.test": "Verbinding testen", "storage.testOk": "Verbinding werkt. Testbestand geschreven, gelezen en verwijderd.",
      "storage.testFail": "Test mislukt", "storage.saved": "Opslag opgeslagen",
      "storage.tested": "Laatst getest", "storage.never": "nog niet",
      "storage.copiedToast": "bestand(en) gekopieerd naar de nieuwe opslag",
      "invitation.scheduleHelp": "Dagplanning (per regel: tijd|label)",
      "invitation.schedulePh": "14:00|Ceremonie\n15:00|Receptie",
      "invitation.rsvpBefore": "Reactie vóór",
      "invitation.rsvpClosesAt": "Aanmeldformulier verbergen na",
      "invitation.photosVisibleFrom": "Foto-upload tonen vanaf",
      "invitation.heroImage": "Hoofdafbeelding of video (jpg/png/webp/mp4/webm, max 24 MB)",
      "invitation.heroVideoHint": "Een video loopt geluidloos achter de koptekst van de uitnodiging.",
      "invitation.publishNow": "Nu publiceren", "invitation.unpublish": "Publicatie intrekken",
      "invitation.invSaved": "Uitnodiging opgeslagen",
      "invitation.publishedToast": "Gepubliceerd", "invitation.unpublishedToast": "Publicatie ingetrokken",
    },
    fr: {
      "nav.wedding": "Mariage", "nav.households": "Foyers", "nav.guests": "Invités", "nav.groups": "Groupes", "nav.messages": "Messages", "nav.photos": "Photos", "nav.tasks": "Tâches",
      "nav.events": "Programme", "nav.seating": "Tables", "nav.moodboard": "Moodboard",
      "nav.notes": "Notes", "nav.budget": "Budget", "nav.vendors": "Prestataires", "nav.registry": "Liste de mariage",
      "notes.title": "Notes", "notes.add": "Ajouter une note", "notes.ph": "Écrire une note…",
      "notes.urlPh": "Lien (facultatif)…", "notes.edit": "Modifier", "notes.saved": "Note enregistrée",
      "notes.empty": "Aucune note pour l'instant.", "notes.confirmDel": "Supprimer la note ?", "notes.added": "Note ajoutée",
      "budget.title": "Budget", "budget.category": "Catégorie", "budget.item": "Poste",
      "budget.estimated": "Estimé", "budget.actual": "Réel", "budget.vendor": "Prestataire",
      "budget.noVendor": "Aucun prestataire", "budget.paid": "Payé", "budget.unpaid": "Non payé",
      "budget.markPaid": "Marquer payé", "budget.markUnpaid": "Marquer non payé",
      "budget.add": "Ajouter un poste", "budget.added": "Poste ajouté", "budget.saved": "Poste enregistré",
      "budget.empty": "Aucun poste budgétaire pour l'instant.", "budget.confirmDel": "Supprimer ce poste ?",
      "budget.edit": "Modifier", "budget.totalEstimated": "Total estimé",
      "budget.totalActual": "Total réel", "budget.remaining": "Restant",
      "budget.payments": "Paiements", "budget.managePayments": "Gérer les paiements",
      "budget.addPayment": "Ajouter un paiement", "budget.paymentAmount": "Montant",
      "budget.paymentDate": "Date", "budget.paymentNote": "Note (facultatif)",
      "budget.paymentAdded": "Paiement ajouté", "budget.paymentConfirmDel": "Supprimer ce paiement ?",
      "budget.noPayments": "Aucun paiement pour l'instant.", "budget.remainingShort": "restant",
      "vendors.title": "Prestataires", "vendors.category": "Catégorie", "vendors.contact": "Contact",
      "vendors.status": "Statut", "vendors.status_contacted": "Contacté",
      "vendors.status_booked": "Réservé", "vendors.status_paid": "Payé",
      "vendors.cost": "Coût", "vendors.notes": "Notes",
      "vendors.add": "Ajouter un prestataire", "vendors.added": "Prestataire ajouté",
      "vendors.saved": "Prestataire enregistré", "vendors.empty": "Aucun prestataire pour l'instant.",
      "vendors.confirmDel": "Supprimer ce prestataire ?", "vendors.edit": "Modifier",
      "registry.title": "Liste de mariage",
      "registry.hint": "Les invités voient cette liste sur leur page RSVP et peuvent réserver un cadeau pour que les autres sachent qu'il est pris.",
      "registry.name": "Cadeau", "registry.description": "Description", "registry.url": "Lien",
      "registry.price": "Prix", "registry.add": "Ajouter un cadeau", "registry.added": "Cadeau ajouté",
      "registry.saved": "Cadeau enregistré", "registry.empty": "Aucun cadeau ajouté pour l'instant.",
      "registry.confirmDel": "Supprimer ce cadeau ?", "registry.edit": "Modifier",
      "registry.claimedBy": "Réservé par", "registry.unclaimed": "Pas encore réservé",
      "nav.invitation": "Invitation",
      "topbar.account": "Compte",
      "account.title": "Compte", "account.current": "Mot de passe actuel", "account.new": "Nouveau mot de passe",
      "account.confirm": "Répéter le nouveau mot de passe", "account.saved": "Mot de passe modifié",
      "account.mismatch": "Les nouveaux mots de passe ne correspondent pas",
      "topbar.logout": "Déconnexion",
      "login.tagline": "Connectez-vous pour gérer votre mariage.",
      "login.email": "E-mail", "login.password": "Mot de passe", "login.submit": "Se connecter",
      "login.failed": "Échec de la connexion",
      "session.expired": "Session expirée",
      "common.loading": "Chargement…", "common.save": "Enregistrer", "common.add": "Ajouter",
      "common.delete": "Supprimer", "common.saved": "Enregistré",
      "common.added": "Ajouté", "common.copied": "Copié",
      "common.name": "Nom", "common.email": "E-mail", "common.address": "Adresse",
      "common.title": "Titre", "common.location": "Lieu",
      "common.description": "Description", "common.of": "sur", "common.yes": "oui",
      "common.no": "non", "common.cancel": "Annuler",
      "wedding.title": "Paramètres du mariage", "wedding.slug": "Slug",
      "wedding.date": "Date du mariage", "wedding.timezone": "Fuseau horaire",
      "wedding.venueName": "Nom du lieu", "wedding.venueAddress": "Adresse du lieu",
      "guests.attending": "présents", "guests.declined": "absents",
      "guests.pending": "en attente", "guests.households": "foyers",
      "guests.hhTitle": "Foyers & invitations", "guests.colGuests": "Invités",
      "guests.dietMsgTitle": "Messages des invités", "guests.noDietMsg": "Pas encore de messages des invités.",
      "messages.meta": "RSVP mis à jour",
      "photos.title": "Photos des invités",
      "photos.empty": "Pas encore de photos des invités.",
      "photos.hidden": "Masquée",
      "photos.show": "Afficher",
      "photos.hide": "Masquer",
      "photos.open": "Ouvrir",
      "guests.colContact": "Contact", "guests.colRsvpLink": "Lien RSVP",
      "guests.allHH": "Tous les foyers",
      "guests.colLang": "Langue", "guests.language": "Langue",
      "guests.noHH": "Aucun foyer pour l'instant.", "guests.optin": "inviter par e-mail",
      "guests.hhAdd": "Ajouter un foyer", "guests.inviteBtn": "Invitation",
      "guests.confirmDelHH": "Supprimer le foyer et ses invités ?",
      "guests.hhAdded": "Foyer ajouté",
      "guests.editBtn": "Modifier", "guests.hhSaved": "Foyer enregistré",
      "guests.guestsTitle": "Invités", "guests.firstName": "Prénom",
      "guests.lastName": "Nom", "guests.colHousehold": "Foyer",
      "guests.colGroup": "Groupe", "guests.colRsvp": "RSVP",
      "guests.colDietary": "Régime", "guests.child": "enfant",
      "guests.notes": "Notes", "guests.guestAdd": "Ajouter un invité",
      "guests.noGuests": "Aucun invité pour l'instant.",
      "guests.confirmDelG": "Supprimer l'invité ?",
      "guests.guestAdded": "Invité ajouté",
      "guests.groupsTitle": "Groupes", "guests.groupName": "Nom du groupe",
      "guests.groupAdd": "Ajouter un groupe", "guests.noGroups": "Aucun groupe pour l'instant.",
      "guests.groupAdded": "Groupe ajouté", "guests.confirmDelGr": "Supprimer le groupe ?",
      "guests.inviteFor": "Invitation pour",
      "guests.inviteHelp": "Envoyez ce lien (ou le QR) au foyer. Il ouvre leur page RSVP personnelle.",
      "guests.copyLink": "Copier le lien",
      "guests.emailInvite": "Envoyer par e-mail",
      "guests.emailInviteOk": "Envoyé par e-mail",
      "guests.emailInviteErr": "Aucune adresse e-mail, ou invitation par e-mail désactivée",
      "guests.guestsBtn": "Invités",
      "guests.guestsOfHH": "Invités de :name",
      "guests.emailInviteConfirm": "Envoyer l'invitation par e-mail à :name ?",
      "guests.emailInviteAll": "Tout envoyer par e-mail",
      "guests.emailInviteAllConfirm": "Envoyer les invitations par e-mail à tous les foyers concernés ?",
      "invitation.emailAt": "Invitations par e-mail à",
      "invitation.emailSendNow": "Envoyer maintenant",
      "invitation.emailSentAt": "Envoyées à",
      "invitation.emailCount": "{s} invitations envoyées sur {t}",
      "invitation.emailToast": "Invitations envoyées par e-mail",
      "invitation.emailFailed": "{p} envoi(s) ont échoué, réessayez",
      "invitation.emailText": "Texte de l'invitation par e-mail",
      "invitation.emailTextHint": "Remplace l'e-mail d'invitation standard pour cette langue. Emplacements : {name} (foyer), {link} (page personnelle), {date} (réponse avant). Le bouton et le lien sont ajoutés automatiquement. Vide signifie le texte standard.",
      "common.linkPrompt": "URL du lien",
      "tasks.title": "Tâches", "tasks.f_all": "tout", "tasks.f_todo": "à faire",
      "tasks.f_doing": "en cours", "tasks.f_done": "fait",
      "tasks.due": "Échéance", "tasks.priority": "Priorité", "tasks.status": "Statut",
      "tasks.done": "Fait", "tasks.reopen": "Rouvrir", "tasks.nothing": "Rien ici.",
      "tasks.dueDate": "Date d'échéance", "tasks.taskAdd": "Ajouter une tâche",
      "tasks.taskAdded": "Tâche ajoutée", "tasks.completed": "Terminé",
      "events.daySchedule": "Programme du jour", "events.colStarts": "Début",
      "events.colEnds": "Fin", "events.startsAt": "Début à",
      "events.endsAt": "Fin à", "events.noEvents": "Aucun événement pour l'instant.",
      "events.evAdd": "Ajouter un événement",
      "events.confirmDelE": "Supprimer l'événement ?",
      "events.evAdded": "Événement ajouté",
      "seating.title": "Plan de table", "seating.tables": "tables",
      "seating.seated": "placés", "seating.unseated": "non placés",
      "seating.empty": "vide", "seating.full": "complet",
      "seating.assignGuest": "Choisir un invité…", "seating.seat": "Placer",
      "seating.noTables": "Aucune table pour l'instant.", "seating.capacity": "Capacité",
      "seating.tableAdd": "Ajouter une table",
      "seating.pickGuest": "Choisissez d'abord un invité",
      "seating.tableAdded": "Table ajoutée",
      "seating.confirmDel": "Supprimer cette table ? Les invités assis ici ne seront plus placés.",
      "moodboard.title": "Moodboard",
      "moodboard.styleHint": "Les pages RSVP reprennent automatiquement les couleurs et l'image d'en-tête de ce tableau.",
      "moodboard.headerBtn": "En-tête", "moodboard.addColor": "Ajouter une couleur",
      "moodboard.dropHint": "Glissez des images ici ou collez-les depuis le presse-papiers (Ctrl+V).",
      "moodboard.addImages": "Choisir des images",
      "moodboard.orUrl": "…ou ajoutez l'URL d'une image :",
      "moodboard.addUrl": "Ajouter l'URL",
      "moodboard.empty": "Moodboard vide.",
      "moodboard.uploading": "Envoi de {n} image(s)…",
      "moodboard.uploaded": "{n} image(s) ajoutée(s)",
      "moodboard.badFile": "Ignoré : pas une image",
      "moodboard.noStorage": "Aucun stockage configuré. L'envoi d'images est désactivé. Configurez-le dans les paramètres de stockage.",
      "moodboard.confirmDel": "Supprimer l'élément ?",
      "invitation.title": "Page d'invitation", "invitation.published": "Publié",
      "invitation.guestsSee": "les invités voient ce contenu sur leur lien RSVP personnel (onglet Invités)",
      "invitation.slug": "Slug (URL publique)", "invitation.dresscode": "Dress code",
      "invitation.headline": "Titre", "invitation.intro": "Intro",
      "invitation.story": "Histoire",
      "invitation.langHint": "Les invités lisent ces textes dans leur langue. Si une traduction manque, ils voient le texte néerlandais.",
      "nav.storage": "Stockage",
      "storage.title": "Stockage", "storage.driver": "Type de stockage",
      "storage.hint": "Tous les médias (actuellement les images du moodboard, plus tard les photos des invités) sont stockés ici. Avec un stockage distant, ils transitent par l'application, ce qui fonctionne aussi avec des buckets privés.",
      "storage.notConfigured": "Aucun stockage configuré. L'envoi de fichiers est désactivé jusqu'à ce que vous en choisissiez un et l'enregistriez ci-dessous.",
      "storage.choose": "Choisissez un fournisseur de stockage",
      "storage.test": "Tester la connexion", "storage.testOk": "La connexion fonctionne. Fichier test écrit, relu et supprimé.",
      "storage.testFail": "Échec du test", "storage.saved": "Stockage enregistré",
      "storage.tested": "Dernier test", "storage.never": "pas encore",
      "storage.copiedToast": "fichier(s) copié(s) vers le nouveau stockage",
      "invitation.scheduleHelp": "Programme (une ligne par item : heure|label)",
      "invitation.schedulePh": "14:00|Cérémonie\n15:00|Vin d'honneur",
      "invitation.rsvpBefore": "Réponse avant",
      "invitation.rsvpClosesAt": "Masquer le formulaire après",
      "invitation.photosVisibleFrom": "Afficher l'envoi de photos à partir de",
      "invitation.heroImage": "Image ou vidéo principale (jpg/png/webp/mp4/webm, max 24 Mo)",
      "invitation.heroVideoHint": "Une vidéo tourne en boucle sans son derrière l'en-tête de l'invitation.",
      "invitation.publishNow": "Publier maintenant", "invitation.unpublish": "Dépublier",
      "invitation.invSaved": "Invitation enregistrée",
      "invitation.publishedToast": "Publié", "invitation.unpublishedToast": "Dépublié",
    },
  };

  const state = {
    token: localStorage.getItem(TOKEN_KEY) || null,
    slug: localStorage.getItem(SLUG_KEY) || null,
    lang: localStorage.getItem(LANG_KEY) || "nl",
    wedding: null,
    cache: {}, // per-view fetched data
  };

  const $ = (sel) => document.querySelector(sel);
  const app = $("#view-main");

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  const langOptions = (sel) => Object.keys(LANG_NAMES).map((l) =>
    `<option value="${l}" ${l === sel ? "selected" : ""}>${LANG_NAMES[l]}</option>`).join("");

  function applyStatic() {
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $("#lang-select").value = state.lang;
    document.documentElement.lang = state.lang;
  }

  function esc(s) {
    return String(s ?? "").replace(/[&<>\"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    setTimeout(() => el.classList.add("hidden"), 2600);
  }

  async function api(path, opts = {}) {
    const headers = { "X-Wedding-Slug": state.slug || "", ...(opts.headers || {}) };
    if (state.token) headers.Authorization = "Bearer " + state.token;
    if (opts.body && !(opts.body instanceof FormData)) {
      headers["Content-Type"] = "application/json";
      opts = { ...opts, body: JSON.stringify(opts.body) };
    }
    const res = await fetch("/api/v1" + path, { ...opts, headers });
    if (res.status === 401 && path !== "/auth/login") { logout(); throw new Error(t("session.expired")); }
    if (!res.ok) {
      let msg = res.statusText;
      try {
        const body = await res.json();
        if (body.message) msg = body.message;
        if (body.errors) msg = Object.values(body.errors).flat().join(", ");
      } catch (_) { /* non-JSON error body */ }
      throw new Error(msg);
    }
    if (res.status === 204) return null;
    const ct = res.headers.get("content-type") || "";
    return ct.includes("json") ? res.json() : res;
  }

  const list = (data, ...keys) => {
    for (const k of keys) if (data && Array.isArray(data[k])) return data[k];
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.data)) return data.data;
    return [];
  };

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(SLUG_KEY);
    state.token = null;
    state.slug = null;
    state.cache = {};
    location.hash = "";
    showLogin();
  }

  function showLogin() {
    $("#topbar").classList.add("hidden");
    $("#view-login").classList.remove("hidden");
    app.classList.add("hidden");
  }

  async function boot() {
    if (!state.token) { showLogin(); return; }
    try {
      const me = await api("/auth/me");
      const wed = list(me.weddings)[0];
      state.slug = state.slug || (wed && wed.slug) || "";
      if (wed) state.wedding = wed;
      localStorage.setItem(SLUG_KEY, state.slug);
      $("#brand-name").textContent = wed ? wed.name : "Wedding planner";
      $("#topbar").classList.remove("hidden");
      $("#view-login").classList.add("hidden");
      app.classList.remove("hidden");
      route();
    } catch (err) {
      if (state.token) toast(err.message);
      logout();
    }
  }

  /* ---------- router ---------- */

  const routes = {
    wedding: viewWedding,
    households: viewHouseholds,
    guests: viewGuests,
    groups: viewGroups,
    messages: viewMessages,
    photos: viewPhotos,
    tasks: viewTasks,
    events: viewEvents,
    seating: viewSeating,
    moodboard: viewMoodboard,
    notes: viewNotes,
    budget: viewBudget,
    vendors: viewVendors,
    registry: viewRegistryAdmin,
    invitation: viewInvitation,
    storage: viewStorage,
    account: viewAccount,
  };

  const STORAGE_FIELDS = {
    s3: [["key", "Access key ID"], ["secret", "Secret access key", 1], ["region", "Region"], ["bucket", "Bucket"], ["endpoint", "Endpoint (S3-compatible)"]],
    ftp: [["host", "Host"], ["port", "Port"], ["username", "Username"], ["password", "Password", 1], ["root", "Root path"], ["ssl", "Use TLS/SSL (1 = yes)"]],
    sftp: [["host", "Host"], ["port", "Port"], ["username", "Username"], ["password", "Password", 1], ["private_key", "Private key (PEM)", 1], ["passphrase", "Key passphrase", 1], ["root", "Root path"]],
    webdav: [["base_uri", "Base URI"], ["username", "Username"], ["password", "Password", 1], ["root", "Root path"]],
    google: [["client_id", "Client ID"], ["client_secret", "Client secret", 1], ["refresh_token", "Refresh token", 1], ["folder_id", "Folder ID"]],
  };
  const STORAGE_DRIVER_NAMES = { s3: "S3 / S3-compatible", ftp: "FTP", sftp: "SFTP (SSH)", webdav: "WebDAV", google: "Google Drive" };

  async function viewStorage() {
    if (!state.cache.storage) state.cache.storage = (await api("/storage")).storage;
    const st = state.cache.storage;
    const cur = (drv, name) => (st.driver === drv ? (st.config && st.config[name]) || "" : "");
    const fieldInput = (drv, [name, label, secret]) => `
      <label>${esc(label)} <input name="cfg_${drv}_${name}" type="${secret ? "password" : "text"}" value="${esc(cur(drv, name))}"></label>`;
    const driverBlocks = Object.keys(STORAGE_DRIVER_NAMES).map((drv) => `
      <fieldset class="lang-block${drv === st.driver ? "" : " hidden"}" data-driver="${drv}">
        ${STORAGE_FIELDS[drv].map((f) => fieldInput(drv, f)).join("")}
      </fieldset>`).join("");
    app.innerHTML = `
      <div class="card" style="text-align:left;max-width:520px">
        <h2>${esc(t("storage.title"))}</h2>
        <p class="muted">${esc(t("storage.hint"))}</p>
        ${!st.driver ? `<p class="muted" style="color:#b23b3b">${esc(t("storage.notConfigured"))}</p>` : ""}
        <p class="muted">${esc(t("storage.tested"))}: ${st.tested_at ? esc(String(st.tested_at).slice(0, 10)) : esc(t("storage.never"))}</p>
        <form id="storage-form">
          <label>${esc(t("storage.driver"))}
            <select name="driver">
              ${!st.driver ? `<option value="" disabled selected>${esc(t("storage.choose"))}</option>` : ""}
              ${Object.entries(STORAGE_DRIVER_NAMES).map(([v, n]) => `<option value="${v}"${v === st.driver ? " selected" : ""}>${esc(n)}</option>`).join("")}
            </select></label>
          ${driverBlocks}
          <button class="primary">${esc(t("common.save"))}</button>
          <button type="button" id="storage-test" class="ghost">${esc(t("storage.test"))}</button>
          <p id="storage-status" class="muted"></p>
        </form>
      </div>`;

    const form = $("#storage-form");
    form.driver.addEventListener("change", () => {
      document.querySelectorAll("#storage-form .lang-block").forEach((f) => f.classList.toggle("hidden", f.dataset.driver !== form.driver.value));
    });
    const collect = () => {
      const drv = form.driver.value;
      const config = {};
      (STORAGE_FIELDS[drv] || []).forEach(([name]) => {
        config[name] = form.querySelector(`[name="cfg_${drv}_${name}"]`)?.value || "";
      });
      return { driver: drv, config };
    };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = $("#storage-status");
      if (!form.driver.value) { status.textContent = t("storage.choose"); return; }
      try {
        const res = await api("/storage", { method: "PUT", body: collect() });
        state.cache.storage = res.storage;
        toast(t("storage.saved") + (res.copied ? " · " + res.copied + " " + t("storage.copiedToast") : ""));
        route();
      } catch (ex) {
        status.textContent = ex.message;
      }
    });
    $("#storage-test").addEventListener("click", async () => {
      const status = $("#storage-status");
      if (!form.driver.value) { status.textContent = t("storage.choose"); return; }
      status.textContent = "…";
      try {
        await api("/storage/test", { method: "POST", body: collect() });
        status.textContent = t("storage.testOk");
      } catch (ex) {
        status.textContent = t("storage.testFail") + ": " + ex.message;
      }
    });
  }

  async function viewAccount() {
    let user = null;
    try { user = (await api("/auth/me")).user; } catch (e) { /* show form regardless */ }
    app.innerHTML = `
      <div class="card narrow" style="text-align:left;max-width:420px">
        <h2>${esc(t("account.title"))}</h2>
        ${user?.email ? `<p class="muted" style="margin-top:0">${esc(user.email)}</p>` : ""}
        <form id="pw-form">
          <label>${esc(t("account.current"))}
            <input type="password" name="current_password" required autocomplete="current-password"></label>
          <label>${esc(t("account.new"))}
            <input type="password" name="password" required minlength="8" autocomplete="new-password"></label>
          <label>${esc(t("account.confirm"))}
            <input type="password" name="password_confirmation" required autocomplete="new-password"></label>
          <button class="primary">${esc(t("common.save"))}</button>
          <p id="pw-error" class="error hidden"></p>
          <p id="pw-ok" class="hidden" style="color:var(--ok)">${esc(t("account.saved"))}</p>
        </form>
      </div>`;

    $("#pw-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.target;
      const err = $("#pw-error"), ok = $("#pw-ok");
      err.classList.add("hidden"); ok.classList.add("hidden");
      if (f.password.value !== f.password_confirmation.value) {
        err.textContent = t("account.mismatch"); err.classList.remove("hidden"); return;
      }
      try {
        await api("/auth/password", {
          method: "PUT",
          body: { current_password: f.current_password.value, password: f.password.value },
        });
        ok.classList.remove("hidden");
        f.reset();
      } catch (ex) {
        err.textContent = ex.message; err.classList.remove("hidden");
      }
    });
  }

  const currentRoute = () => (location.hash || "#/wedding").replace(/^#\//, "").split("/")[0];

  function route() {
    const name = currentRoute();
    const fn = routes[name] || viewWedding;
    document.querySelectorAll("#nav a").forEach((a) =>
      a.classList.toggle("active", a.getAttribute("href") === "#/" + name.split("/")[0]));
    app.innerHTML = `<p class="muted">${esc(t("common.loading"))}</p>`;
    fn().catch((err) => { app.innerHTML = '<div class="card"><p class="error">' + esc(err.message) + "</p></div>"; });
  }

  window.addEventListener("hashchange", route);

  /* ---------- helpers ---------- */

  const ICON_PEN = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zM20.7 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>';
  const ICON_TRASH = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M6 19c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>';

  function fmtDate(v) { return v ? esc(String(v).slice(0, 10)) : ""; }
  function opt(groups, sel, valKey = "id", labelKey = "name") {
    return '<option value=""></option>' + groups.map((g) =>
      `<option value="${esc(g[valKey])}" ${String(sel) === String(g[valKey]) ? "selected" : ""}>${esc(g[labelKey])}</option>`).join("");
  }

  /* ---------- wedding ---------- */

  async function viewWedding() {
    if (!state.cache.wedding) state.cache.wedding = (await api("/wedding")).wedding;
    const w = state.cache.wedding;
    app.innerHTML = `
      <div class="card">
        <h1>${esc(t("wedding.title"))}</h1>
        <form id="wedding-form">
          <div class="row">
            <label>${esc(t("common.name"))} <input name="name" value="${esc(w.name)}" required></label>
            <label>${esc(t("wedding.slug"))} <input name="slug" value="${esc(w.slug)}"></label>
          </div>
          <div class="row">
            <label>${esc(t("wedding.date"))} <input type="date" name="wedding_date" value="${fmtDate(w.wedding_date)}"></label>
            <label>${esc(t("wedding.timezone"))} <input name="timezone" value="${esc(w.timezone)}"></label>
          </div>
          <div class="row">
            <label>${esc(t("wedding.venueName"))} <input name="venue_name" value="${esc(w.venue_name)}"></label>
            <label>${esc(t("wedding.venueAddress"))} <input name="venue_address" value="${esc(w.venue_address)}"></label>
          </div>
          <button class="primary">${esc(t("common.save"))}</button>
        </form>
      </div>`;
    $("#wedding-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const body = Object.fromEntries(f.entries());
      for (const k of Object.keys(body)) if (body[k] === "") delete body[k];
      state.cache.wedding = (await api("/wedding", { method: "PUT", body })).wedding;
      $("#brand-name").textContent = state.cache.wedding.name;
      toast(t("common.saved"));
    });
  }

  /* ---------- guests (households / guests / groups) ---------- */

  async function viewMessages() {
    const hh = list(await api("/households"), "households");
    const withMsg = hh.filter((h) => (h.rsvp_message || "").trim());
    app.innerHTML = `
      <div class="card">
        <h2>${esc(t("guests.dietMsgTitle"))}</h2>
        ${withMsg.map((h) => `
          <div class="dm-hh">
            <b>${esc(h.name || t("common.name"))}</b>
            <div class="dm-msg">“${esc(h.rsvp_message.trim())}”</div>
            ${h.rsvp_updated_at ? `<div class="dm-line muted">${esc(t("messages.meta"))}: ${esc(String(h.rsvp_updated_at).slice(0, 10))}</div>` : ""}
          </div>`).join("") || `<p class="muted">${esc(t("guests.noDietMsg"))}</p>`}
      </div>`;
  }

  async function viewPhotos() {
    const d = await api("/photos");
    const photos = list(d, "photos");
    app.innerHTML = `
      <div class="card">
        <h2>${esc(t("photos.title"))}</h2>
        <div class="ph-admin-grid">
          ${photos.map((p) => `
            <div class="ph-admin-tile ${p.approved ? "" : "ph-hidden"}">
              <a href="${esc(p.image_url)}" target="_blank" rel="noopener">
                <img loading="lazy" src="${esc(p.thumb_url || p.image_url)}" alt="">
              </a>
              <div class="ph-admin-meta">
                <span class="ph-admin-hh">${esc(p.household || "")}</span>
                ${p.approved ? "" : `<span class="ph-admin-badge">${esc(t("photos.hidden"))}</span>`}
              </div>
              <div class="ph-admin-actions">
                <button type="button" data-phtoggle="${p.id}" data-approved="${p.approved ? 0 : 1}">${esc(p.approved ? t("photos.hide") : t("photos.show"))}</button>
                <button type="button" class="danger" data-phdel="${p.id}">${esc(t("common.delete"))}</button>
              </div>
            </div>`).join("") || `<p class="muted">${esc(t("photos.empty"))}</p>`}
        </div>
      </div>`;
    app.querySelectorAll("[data-phtoggle]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        btn.disabled = true;
        await api(`/photos/${btn.dataset.phtoggle}/approved`, {
          method: "PATCH", body: JSON.stringify({ approved: btn.dataset.approved === "1" }),
        });
        viewPhotos();
      });
    });
    app.querySelectorAll("[data-phdel]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm(t("common.delete"))) return;
        btn.disabled = true;
        await api(`/photos/${btn.dataset.phdel}`, { method: "DELETE" });
        viewPhotos();
      });
    });
  }

  async function loadGuestsCache() {
    if (!state.cache.guests) {
      const [hh, gs, gr] = await Promise.all([
        api("/households"), api("/guests"), api("/guest-groups")]);
      state.cache.guests = {
        households: list(hh, "households"),
        guests: list(gs, "guests"),
        groups: list(gr, "groups", "guest_groups", "guestGroups"),
      };
    }
    return state.cache.guests;
  }

  async function viewHouseholds() {
    const c = await loadGuestsCache();
    app.innerHTML = `
      <div class="card">
        <h2>${esc(t("guests.hhTitle"))} <button type="button" class="ghost small" id="email-all-btn">${esc(t("guests.emailInviteAll"))}</button></h2>
        <div class="table-wrap"><table id="hh-table">
          <thead><tr><th>${esc(t("common.name"))}</th><th>${esc(t("guests.colGuests"))}</th><th>${esc(t("guests.colContact"))}</th><th>${esc(t("guests.colLang"))}</th><th></th></tr></thead>
          <tbody>${c.households.map(hhRow).join("") || `<tr><td colspan="5" class="muted">${esc(t("guests.noHH"))}</td></tr>`}</tbody>
        </table></div>
        <form id="hh-form" class="inline-form">
          <div class="row">
            <label>${esc(t("common.name"))} <input name="name" placeholder="Familie de Vries"></label>
            <label>${esc(t("common.email"))} <input name="email" type="email"></label>
            <label>${esc(t("guests.language"))} <select name="language">${langOptions("nl")}</select></label>
          </div>
          <div class="row">
            <label>${esc(t("common.address"))} <input name="address"></label>
            <label><input type="checkbox" name="email_opt_in" style="width:auto"> ${esc(t("guests.optin"))}</label>
          </div>
          <button class="primary">${esc(t("guests.hhAdd"))}</button>
        </form>
      </div>`;

    $("#hh-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      body.email_opt_in = !!body.email_opt_in;
      if (!body.language) delete body.language;
      await api("/households", { method: "POST", body });
      delete state.cache.guests; route(); toast(t("guests.hhAdded"));
    });
    document.querySelectorAll("[data-edit-hh]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const h = c.households.find((x) => x.id === Number(btn.dataset.editHh));
        if (!h) return;
        btn.closest("tr").innerHTML = hhEditRow(h);
        $("#hh-edit-cancel").addEventListener("click", route);
        $("#hh-edit-form").addEventListener("submit", async (e) => {
          e.preventDefault();
          const body = Object.fromEntries(new FormData(e.target).entries());
          body.email_opt_in = !!body.email_opt_in;
          for (const k of ["name", "address", "email"]) if (!body[k]) body[k] = null;
          try {
            await api("/households/" + h.id, { method: "PUT", body });
            delete state.cache.guests; route(); toast(t("guests.hhSaved"));
          } catch (err) { toast(err.message); }
        });
      }));
    document.querySelectorAll("[data-invite]").forEach((btn) =>
      btn.addEventListener("click", () => showInvite(Number(btn.dataset.invite))));
    document.querySelectorAll("[data-del-hh]").forEach((btn) =>
      btn.addEventListener("click", async () => {
        if (!confirm(t("guests.confirmDelHH"))) return;
        await api("/households/" + btn.dataset.delHh, { method: "DELETE" });
        delete state.cache.guests; route();
      }));
    document.querySelectorAll("[data-hh-lang]").forEach((sel) =>
      sel.addEventListener("change", async () => {
        try {
          await api("/households/" + sel.dataset.hhLang, { method: "PUT", body: { language: sel.value } });
          delete state.cache.guests; route();
          toast(LANG_NAMES[sel.value]);
        } catch (err) {
          toast(err.message);
          route();
        }
      }));
    $("#email-all-btn").addEventListener("click", async () => {
      if (!confirm(t("guests.emailInviteAllConfirm"))) return;
      try {
        const res = await api("/invitation/invite-email", { method: "POST" });
        delete state.cache.guests;
        delete state.cache.invitation;
        route();
        toast(res.pending > 0
          ? t("invitation.emailFailed").replace("{p}", res.pending)
          : t("invitation.emailToast"));
      } catch (err) {
        toast(err.message);
      }
    });
    document.querySelectorAll("[data-hh-guests]").forEach((btn) =>
      btn.addEventListener("click", () => {
        location.hash = "#/guests/" + btn.dataset.hhGuests;
      }));
  }

  async function viewGuests() {
    const c = await loadGuestsCache();
    const hhId = Number(location.hash.split("/")[2]) || "";
    const tally = { yes: 0, no: 0, pending: 0 };
    c.guests.forEach((g) => { tally[g.rsvp_status || "pending"] = (tally[g.rsvp_status || "pending"] || 0) + 1; });
    const shown = hhId ? c.guests.filter((g) => g.household_id === hhId) : c.guests;

    app.innerHTML = `
      <div class="summary">
        <div class="card"><b>${tally.yes || 0}</b> ${esc(t("guests.attending"))}</div>
        <div class="card"><b>${tally.no || 0}</b> ${esc(t("guests.declined"))}</div>
        <div class="card"><b>${tally.pending || 0}</b> ${esc(t("guests.pending"))}</div>
        <div class="card"><b>${c.households.length}</b> ${esc(t("guests.households"))}</div>
      </div>
      <div class="card">
        <h2>${esc(t("guests.guestsTitle"))}</h2>
        <div class="toolbar">
          <select id="hh-filter" class="lang">
            <option value="">${esc(t("guests.allHH"))}</option>
            ${c.households.map((h) => `<option value="${h.id}" ${String(h.id) === String(hhId) ? "selected" : ""}>${esc(h.name)}</option>`).join("")}
          </select>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>${esc(t("common.name"))}</th><th>${esc(t("guests.colHousehold"))}</th><th>${esc(t("guests.colGroup"))}</th><th>${esc(t("guests.colRsvp"))}</th><th>${esc(t("guests.colDietary"))}</th><th></th></tr></thead>
          <tbody>${shown.map(guestRow).join("") || `<tr><td colspan="6" class="muted">${esc(t("guests.noGuests"))}</td></tr>`}</tbody>
        </table></div>
        <form id="guest-form" class="inline-form">
          <div class="row">
            <label>${esc(t("guests.firstName"))} <input name="first_name" required></label>
            <label>${esc(t("guests.lastName"))} <input name="last_name"></label>
            <label>${esc(t("guests.colHousehold"))} <select name="household_id">${opt(c.households, hhId || undefined)}</select></label>
            <label>${esc(t("guests.colGroup"))} <select name="guest_group_id">${opt(c.groups)}</select></label>
          </div>
          <div class="row">
            <label><input type="checkbox" name="is_child" style="width:auto"> ${esc(t("guests.child"))}</label>
            <label>${esc(t("guests.notes"))} <input name="notes"></label>
          </div>
          <button class="primary">${esc(t("guests.guestAdd"))}</button>
        </form>
      </div>`;

    $("#hh-filter").addEventListener("change", (e) => {
      location.hash = e.target.value ? "#/guests/" + e.target.value : "#/guests";
    });
    $("#guest-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      body.is_child = !!body.is_child;
      for (const k of ["guest_group_id", "household_id"]) if (!body[k]) delete body[k];
      await api("/guests", { method: "POST", body });
      delete state.cache.guests; route(); toast(t("guests.guestAdded"));
    });
    document.querySelectorAll("[data-del-g]").forEach((btn) =>
      btn.addEventListener("click", async () => {
        if (!confirm(t("guests.confirmDelG"))) return;
        await api("/guests/" + btn.dataset.delG, { method: "DELETE" });
        delete state.cache.guests; route();
      }));
    document.querySelectorAll("[data-rsvp]").forEach((btn) =>
      btn.addEventListener("click", async () => {
        const next = { pending: "yes", yes: "no", no: "pending" }[btn.dataset.cur] || "yes";
        await api("/guests/" + btn.dataset.rsvp, { method: "PUT", body: { rsvp_status: next } });
        delete state.cache.guests; route();
      }));
  }

  async function viewGroups() {
    const c = await loadGuestsCache();
    app.innerHTML = `
      <div class="card">
        <h2>${esc(t("guests.groupsTitle"))}</h2>
        <div class="table-wrap"><table>
          <tbody>${c.groups.map((g) => `<tr>
            <td>${esc(g.name)}</td>
            <td class="actions"><button class="icon-btn" data-del-gr="${g.id}" title="${esc(t("common.delete"))}" aria-label="${esc(t("common.delete"))}">${ICON_TRASH}</button></td>
          </tr>`).join("") || `<tr><td class="muted">${esc(t("guests.noGroups"))}</td></tr>`}</tbody>
        </table></div>
        <form id="group-form" class="inline-form">
          <div class="row"><label>${esc(t("guests.groupName"))} <input name="name" required></label></div>
          <button class="primary">${esc(t("guests.groupAdd"))}</button>
        </form>
      </div>`;

    $("#group-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      await api("/guest-groups", { method: "POST", body });
      delete state.cache.guests; route(); toast(t("guests.groupAdded"));
    });
    document.querySelectorAll("[data-del-gr]").forEach((btn) =>
      btn.addEventListener("click", async () => {
        if (!confirm(t("guests.confirmDelGr"))) return;
        await api("/guest-groups/" + btn.dataset.delGr, { method: "DELETE" });
        delete state.cache.guests; route();
      }));
  }

  function hhRow(h) {
    const n = (h.guests || []).length;
    return `<tr>
      <td>${esc(h.name)}</td>
      <td>${n}</td>
      <td>${esc(h.email || h.address || "")}${h.invite_email_sent_at ? ` <span class="badge">${esc(t("guests.emailInviteOk"))}</span>` : ""}</td>
      <td><select class="lang" data-hh-lang="${h.id}">${langOptions(h.language || "nl")}</select></td>
      <td class="actions"><button class="small ghost" data-hh-guests="${h.id}">${esc(t("guests.guestsBtn"))}</button>
        <button class="small" data-invite="${h.id}">${esc(t("guests.inviteBtn"))}</button>
        <button class="icon-btn" data-edit-hh="${h.id}" title="${esc(t("guests.editBtn"))}" aria-label="${esc(t("guests.editBtn"))}">${ICON_PEN}</button>
        <button class="icon-btn" data-del-hh="${h.id}" title="${esc(t("common.delete"))}" aria-label="${esc(t("common.delete"))}">${ICON_TRASH}</button>
      </td></tr>`;
  }

  function hhEditRow(h) {
    return `<td colspan="5">
      <form class="inline-form" id="hh-edit-form">
        <div class="row">
          <label>${esc(t("common.name"))} <input name="name" value="${esc(h.name)}"></label>
          <label>${esc(t("common.email"))} <input name="email" type="email" value="${esc(h.email || "")}"></label>
          <label>${esc(t("guests.language"))} <select name="language">${langOptions(h.language || "nl")}</select></label>
        </div>
        <div class="row">
          <label>${esc(t("common.address"))} <input name="address" value="${esc(h.address || "")}"></label>
          <label><input type="checkbox" name="email_opt_in" style="width:auto" ${h.email_opt_in ? "checked" : ""}> ${esc(t("guests.optin"))}</label>
        </div>
        <button class="primary">${esc(t("common.save"))}</button>
        <button type="button" class="ghost" id="hh-edit-cancel">${esc(t("common.cancel"))}</button>
      </form>
    </td>`;
  }

  function guestRow(g) {
    const hh = state.cache.guests.households.find((x) => x.id === g.household_id);
    const gr = state.cache.guests.groups.find((x) => x.id === g.guest_group_id);
    const st = g.rsvp_status || "pending";
    return `<tr>
      <td>${esc([g.first_name, g.last_name].filter(Boolean).join(" "))}${g.is_child ? ` <span class="badge">${esc(t("guests.child"))}</span>` : ""}</td>
      <td>${esc(hh ? hh.name : "")}</td>
      <td>${esc(gr ? gr.name : "")}</td>
      <td><button class="small badge ${st}" data-rsvp="${g.id}" data-cur="${st}">${esc(st)}</button></td>
      <td>${esc(g.dietary || "")}</td>
      <td class="actions"><button class="icon-btn" data-del-g="${g.id}" title="${esc(t("common.delete"))}" aria-label="${esc(t("common.delete"))}">${ICON_TRASH}</button></td>
    </tr>`;
  }

  async function showInvite(hhId) {
    const inv = await api(`/households/${hhId}/invite`);
    const blob = await (await api(`/households/${hhId}/qr.svg`)).blob();
    const qrUrl = URL.createObjectURL(blob);
    const hh = state.cache.guests.households.find((h) => h.id === hhId);
    const hhName = hh?.name || "";
    app.insertAdjacentHTML("beforeend", `
      <div class="card" id="invite-card">
        <h2>${esc(t("guests.inviteFor"))} ${esc(hhName)}</h2>
        <div class="qr-box">
          <img src="${qrUrl}" alt="QR code">
          <div>
            <p class="muted">${esc(t("guests.inviteHelp"))}</p>
            <p class="invite-url">${esc(inv.url)}</p>
            <p><button class="primary small" id="copy-invite">${esc(t("guests.copyLink"))}</button></p>
            <p><button class="ghost small" id="email-invite">${esc(hh?.invite_email_sent_at ? t("guests.emailInviteResend") : t("guests.emailInvite"))}</button></p>
          </div>
        </div>
      </div>`);
    $("#invite-card").scrollIntoView({ behavior: "smooth", block: "center" });
    $("#copy-invite").addEventListener("click", () => {
      navigator.clipboard.writeText(inv.url).then(() => toast(t("common.copied")));
    });
    $("#email-invite").addEventListener("click", async () => {
      if (!inv.email || !inv.email_opt_in) { toast(t("guests.emailInviteErr")); return; }
      if (!confirm(t("guests.emailInviteConfirm").replace(":name", hhName))) return;
      try {
        await api(`/households/${hhId}/invite-email`, { method: "POST" });
        delete state.cache.guests;
        route();
        toast(t("guests.emailInviteOk"));
      } catch (err) {
        toast(err.message);
      }
    });
  }

  /* ---------- tasks ---------- */

  async function viewTasks() {
    if (!state.cache.tasks) state.cache.tasks = list((await api("/tasks")), "tasks");
    const tasks = state.cache.tasks;
    const filter = $("#task-filter") ? $("#task-filter").value : "all";
    const shown = tasks.filter((x) => filter === "all" || x.status === filter);
    const prio = { low: "badge", normal: "badge", high: "badge status-doing" };
    app.innerHTML = `
      <div class="card">
        <h2>${esc(t("tasks.title"))}</h2>
        <div class="toolbar">
          <select id="task-filter">
            ${["all", "todo", "doing", "done"].map((s) => `<option value="${s}" ${filter === s ? "selected" : ""}>${esc(t("tasks.f_" + s))}</option>`).join("")}
          </select>
          <span class="muted">${shown.length} ${esc(t("common.of"))} ${tasks.length}</span>
        </div>
        <table>
          <thead><tr><th>${esc(t("common.title"))}</th><th>${esc(t("tasks.due"))}</th><th>${esc(t("tasks.priority"))}</th><th>${esc(t("tasks.status"))}</th><th></th></tr></thead>
          <tbody>${shown.map((x) => `<tr>
            <td>${esc(x.title)}${x.description ? `<br><span class="muted">${esc(x.description)}</span>` : ""}</td>
            <td>${fmtDate(x.due_date)}</td>
            <td><span class="${prio[x.priority] || "badge"}">${esc(x.priority)}</span></td>
            <td><span class="badge status-${esc(x.status)}">${esc(t("tasks.f_" + x.status))}</span></td>
            <td class="actions">
              ${x.status !== "done" ? `<button class="small" data-done="${x.id}">${esc(t("tasks.done"))}</button>` : `<button class="small" data-reopen="${x.id}">${esc(t("tasks.reopen"))}</button>`}
              <button class="small ghost" data-del-t="${x.id}">${esc(t("common.delete"))}</button>
            </td></tr>`).join("") || `<tr><td colspan="5" class="muted">${esc(t("tasks.nothing"))}</td></tr>`}</tbody>
        </table>
        <form id="task-form" class="inline-form">
          <div class="row">
            <label>${esc(t("common.title"))} <input name="title" required></label>
            <label>${esc(t("tasks.dueDate"))} <input type="date" name="due_date"></label>
            <label>${esc(t("tasks.priority"))} <select name="priority"><option>normal</option><option>low</option><option>high</option></select></label>
          </div>
          <label>${esc(t("common.description"))} <textarea name="description"></textarea></label>
          <button class="primary">${esc(t("tasks.taskAdd"))}</button>
        </form>
      </div>`;
    $("#task-filter").addEventListener("change", viewTasks);
    $("#task-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      for (const k of Object.keys(body)) if (body[k] === "") delete body[k];
      await api("/tasks", { method: "POST", body });
      delete state.cache.tasks; route(); toast(t("tasks.taskAdded"));
    });
    const act = (sel, url) => document.querySelectorAll(sel).forEach((b) =>
      b.addEventListener("click", async () => {
        await api(url.replace(":id", b.dataset.done || b.dataset.reopen || b.dataset.delT), { method: b.dataset.delT ? "DELETE" : "POST" });
        delete state.cache.tasks; route();
        if (b.dataset.done) toast(t("tasks.completed"));
      }));
    act("[data-done]", "/tasks/:id/complete");
    act("[data-reopen]", "/tasks/:id/reopen");
    act("[data-del-t]", "/tasks/:id");
  }

  /* ---------- events ---------- */

  async function viewEvents() {
    if (!state.cache.events) state.cache.events = list((await api("/events")), "events");
    const events = state.cache.events;
    app.innerHTML = `
      <div class="card">
        <h2>${esc(t("events.daySchedule"))}</h2>
        <table>
          <thead><tr><th>${esc(t("events.colStarts"))}</th><th>${esc(t("events.colEnds"))}</th><th>${esc(t("common.title"))}</th><th>${esc(t("common.location"))}</th><th></th></tr></thead>
          <tbody>${events.map((ev) => `<tr>
            <td>${esc(String(ev.starts_at || "").slice(0, 16).replace("T", " "))}</td>
            <td>${esc(String(ev.ends_at || "").slice(11, 16))}</td>
            <td>${esc(ev.title)}</td>
            <td>${esc(ev.location || "")}</td>
            <td class="actions"><button class="small ghost" data-del-e="${ev.id}">${esc(t("common.delete"))}</button></td>
          </tr>`).join("") || `<tr><td colspan="5" class="muted">${esc(t("events.noEvents"))}</td></tr>`}</tbody>
        </table>
        <form id="event-form" class="inline-form">
          <div class="row">
            <label>${esc(t("common.title"))} <input name="title" required></label>
            <label>${esc(t("common.location"))} <input name="location"></label>
          </div>
          <div class="row">
            <label>${esc(t("events.startsAt"))} <input type="datetime-local" name="starts_at" required></label>
            <label>${esc(t("events.endsAt"))} <input type="datetime-local" name="ends_at"></label>
          </div>
          <label>${esc(t("common.description"))} <textarea name="description"></textarea></label>
          <button class="primary">${esc(t("events.evAdd"))}</button>
        </form>
      </div>`;
    $("#event-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      for (const k of Object.keys(body)) if (body[k] === "") delete body[k];
      await api("/events", { method: "POST", body });
      delete state.cache.events; route(); toast(t("events.evAdded"));
    });
    document.querySelectorAll("[data-del-e]").forEach((b) =>
      b.addEventListener("click", async () => {
        if (!confirm(t("events.confirmDelE"))) return;
        await api("/events/" + b.dataset.delE, { method: "DELETE" });
        delete state.cache.events; route();
      }));
  }

  /* ---------- seating ---------- */

  async function viewSeating() {
    if (!state.cache.seating) {
      const [ov, tb, gs] = await Promise.all([api("/seating/overview"), api("/tables"), api("/guests")]);
      state.cache.seating = {
        overview: ov.tables || ov.overview || (Array.isArray(ov) ? ov : []),
        tables: list(tb, "tables"),
        guests: list(gs, "guests"),
      };
    }
    const c = state.cache.seating;
    const assigned = new Set();
    c.overview.forEach((x) => (x.guests || []).forEach((g) => assigned.add(g.id)));
    const unassigned = c.guests.filter((g) => !assigned.has(g.id));
    app.innerHTML = `
      <div class="card">
        <h2>${esc(t("seating.title"))}</h2>
        <div class="summary">
          <div class="card"><b>${c.tables.length}</b> ${esc(t("seating.tables"))}</div>
          <div class="card"><b>${assigned.size}</b> ${esc(t("seating.seated"))}</div>
          <div class="card"><b>${unassigned.length}</b> ${esc(t("seating.unseated"))}</div>
        </div>
        <div class="row">${c.tables.map((x) => {
          const guests = x.guests || [];
          const full = guests.length >= (x.capacity || 99);
          return `<div class="card" style="flex:1;min-width:220px">
            <h2>${esc(x.name)} <span class="badge">${guests.length}/${x.capacity || "?"}</span>
              <button class="small ghost" data-del-table="${x.id}" style="float:right" title="${esc(t("common.delete"))}">✕</button></h2>
            <ul>${guests.map((g) => `<li>${esc(g.first_name || g.name || "guest " + g.id)}
              <button class="small ghost" data-unassign="${x.id}:${g.id}">×</button></li>`).join("") || `<li class="muted">${esc(t("seating.empty"))}</li>`}</ul>
            ${full ? `<p class="muted">${esc(t("seating.full"))}</p>` : `
            <select data-sel="${x.id}" style="margin-bottom:6px">
              <option value="">${esc(t("seating.assignGuest"))}</option>
              ${unassigned.map((g) => `<option value="${g.id}">${esc([g.first_name, g.last_name].filter(Boolean).join(" "))}</option>`).join("")}
            </select>
            <button class="primary small" data-assign="${x.id}">${esc(t("seating.seat"))}</button>`}
          </div>`;
        }).join("") || `<p class="muted">${esc(t("seating.noTables"))}</p>`}</div>
        <form id="table-form" class="inline-form">
          <div class="row">
            <label>${esc(t("common.name"))} <input name="name" required placeholder="Table 1"></label>
            <label>${esc(t("seating.capacity"))} <input type="number" name="capacity" min="1" max="50" value="8"></label>
          </div>
          <button class="primary">${esc(t("seating.tableAdd"))}</button>
        </form>
      </div>`;

    $("#table-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      body.capacity = Number(body.capacity);
      await api("/tables", { method: "POST", body });
      delete state.cache.seating; route(); toast(t("seating.tableAdded"));
    });
    document.querySelectorAll("[data-assign]").forEach((b) =>
      b.addEventListener("click", async () => {
        const sel = document.querySelector(`[data-sel="${b.dataset.assign}"]`);
        if (!sel.value) return toast(t("seating.pickGuest"));
        await api(`/tables/${b.dataset.assign}/assign`, { method: "POST", body: { guest_id: Number(sel.value) } });
        delete state.cache.seating; route();
      }));
    document.querySelectorAll("[data-del-table]").forEach((b) =>
      b.addEventListener("click", async () => {
        if (!confirm(t("seating.confirmDel"))) return;
        await api("/tables/" + b.dataset.delTable, { method: "DELETE" });
        delete state.cache.seating; route();
      }));
    document.querySelectorAll("[data-unassign]").forEach((b) =>
      b.addEventListener("click", async () => {
        const [tableId, guestId] = b.dataset.unassign.split(":");
        await api(`/tables/${tableId}/assign/${guestId}`, { method: "DELETE" });
        delete state.cache.seating; route();
      }));
  }

  /* ---------- moodboard ---------- */

  const onMoodboard = () => currentRoute() === "moodboard";

  async function uploadImages(files) {
    const imgs = files.filter((f) => f.type.startsWith("image/"));
    if (!imgs.length) { toast(t("moodboard.badFile")); return; }
    if (!state.cache.storage?.driver) { toast(t("moodboard.noStorage")); return; }
    toast(t("moodboard.uploading").replace("{n}", imgs.length));
    let ok = 0;
    for (const f of imgs) {
      const fd = new FormData();
      fd.append("type", "image");
      fd.append("title", f.name.replace(/\.[^.]+$/, ""));
      fd.append("image", f);
      try { await api("/moodboard", { method: "POST", body: fd }); ok++; }
      catch (err) { toast(err.message); }
    }
    delete state.cache.moodboard; route();
    if (ok) toast(t("moodboard.uploaded").replace("{n}", ok));
  }

  document.addEventListener("paste", (e) => {
    if (!onMoodboard() || !state.token) return;
    const files = [...(e.clipboardData?.files || [])].filter((f) => f.type.startsWith("image/"));
    if (files.length) { e.preventDefault(); uploadImages(files); }
  });
  document.addEventListener("dragover", (e) => {
    if (!onMoodboard()) return;
    e.preventDefault();
    document.body.classList.add("dragging");
  });
  document.addEventListener("dragleave", (e) => {
    if (!e.relatedTarget) document.body.classList.remove("dragging");
  });
  document.addEventListener("drop", (e) => {
    if (!onMoodboard()) return;
    e.preventDefault();
    document.body.classList.remove("dragging");
    const files = [...(e.dataTransfer?.files || [])].filter((f) => f.type.startsWith("image/"));
    if (files.length) uploadImages(files);
  });

  function moodTile(m, i, n) {
    const url = m.image_url || (m.payload && m.payload.url) || "";
    let body;
    if (m.type === "image" && url) body = `<img src="${esc(url)}" alt="${esc(m.title || "")}" loading="lazy">`;
    else if (m.type === "color") body = `<div class="swatch" style="background:${esc((m.payload && m.payload.color) || "#ccc")}"></div>`;
    else body = `<div class="tile-body">${esc((m.payload && m.payload.text) || m.title || "")}</div>`;
    return `<div class="mood-tile${m.header ? " is-header" : ""}" draggable="true" data-id="${m.id}">
      ${body}
      ${m.title && (m.type === "image" || m.type === "color") ? `<div class="tile-title">${esc(m.title)}</div>` : ""}
      <div class="tile-actions">
        ${m.type === "image" ? `<button class="small ${m.header ? "primary" : "ghost"}" data-hdr="${m.id}" title="${esc(t("moodboard.headerBtn"))}">${m.header ? "✓ " : ""}${esc(t("moodboard.headerBtn"))}</button>` : ""}
        <button class="small" data-up="${m.id}" ${i === 0 ? "disabled" : ""}>↑</button>
        <button class="small" data-down="${m.id}" ${i === n - 1 ? "disabled" : ""}>↓</button>
        <button class="small" data-del-m="${m.id}">×</button>
      </div>
    </div>`;
  }

  async function viewNotes() {
    if (!state.cache.notes) state.cache.notes = list((await api("/notes")), "notes");
    const items = state.cache.notes;
    app.innerHTML = `
      <div class="card">
        <h2>${esc(t("notes.title"))}</h2>
        <table><tbody>${items.map((n) => `<tr>
          <td>${esc(n.text).replace(/\n/g, "<br>")}${n.url ? `<br><a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.url)}</a>` : ""}</td>
          <td class="actions">
            <button class="small ghost" data-edit-note="${n.id}">${esc(t("notes.edit"))}</button>
            <button class="small ghost" data-del-note="${n.id}">${esc(t("common.delete"))}</button>
          </td>
        </tr>`).join("") || `<tr><td class="muted">${esc(t("notes.empty"))}</td></tr>`}</tbody></table>
        <form id="note-form" class="inline-form">
          <textarea name="text" rows="2" required placeholder="${esc(t("notes.ph"))}"></textarea>
          <input name="url" type="url" placeholder="${esc(t("notes.urlPh"))}">
          <button class="primary">${esc(t("notes.add"))}</button>
        </form>
      </div>`;

    $("#note-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      if (!body.url) delete body.url;
      await api("/notes", { method: "POST", body });
      delete state.cache.notes; route(); toast(t("notes.added"));
    });
    document.querySelectorAll("[data-del-note]").forEach((b) =>
      b.addEventListener("click", async () => {
        if (!confirm(t("notes.confirmDel"))) return;
        await api("/notes/" + b.dataset.delNote, { method: "DELETE" });
        delete state.cache.notes; route();
      }));
    document.querySelectorAll("[data-edit-note]").forEach((b) =>
      b.addEventListener("click", () => {
        const n = items.find((x) => x.id === Number(b.dataset.editNote));
        if (!n) return;
        b.closest("tr").innerHTML = `
          <td colspan="2">
            <form class="inline-form" id="note-edit-form">
              <textarea name="text" rows="3" required>${esc(n.text)}</textarea>
              <input name="url" type="url" placeholder="${esc(t("notes.urlPh"))}" value="${esc(n.url || "")}">
              <button class="primary">${esc(t("common.save"))}</button>
              <button type="button" class="ghost" id="note-edit-cancel">${esc(t("common.cancel"))}</button>
            </form>
          </td>`;
        $("#note-edit-cancel").addEventListener("click", route);
        $("#note-edit-form").addEventListener("submit", async (e) => {
          e.preventDefault();
          const body = Object.fromEntries(new FormData(e.target).entries());
          if (!body.url) body.url = null;
          try {
            await api("/notes/" + n.id, { method: "PUT", body });
            delete state.cache.notes; route(); toast(t("notes.saved"));
          } catch (err) { toast(err.message); }
        });
      }));
  }

  /* ---------- shared categories (budget + vendors) ---------- */

  function categoryList(budgetItems, vendorsList) {
    const cats = new Set();
    budgetItems.forEach((i) => { if (i.category) cats.add(i.category); });
    vendorsList.forEach((v) => { if (v.category) cats.add(v.category); });
    return [...cats].sort((a, b) => a.localeCompare(b));
  }

  function categoryDatalist(categories) {
    return `<datalist id="category-list">${categories.map((c) => `<option value="${esc(c)}"></option>`).join("")}</datalist>`;
  }

  /* ---------- budget ---------- */

  async function viewBudget() {
    if (!state.cache.budget) state.cache.budget = list((await api("/budget-items")), "items");
    if (!state.cache.vendors) state.cache.vendors = list((await api("/vendors")), "vendors");
    const items = state.cache.budget;
    const vendors = state.cache.vendors;
    const categories = categoryList(items, vendors);
    const num = (v) => (v === null || v === undefined || v === "" ? 0 : Number(v));
    const money = (v) => (v === null || v === undefined || v === "" ? "?" : "€ " + num(v).toFixed(2));
    const totalEst = items.reduce((s, i) => s + num(i.estimated_cost), 0);
    const totalAct = items.reduce((s, i) => s + num(i.effective_actual_cost), 0);
    const vendorOptions = (sel) => `<option value="">${esc(t("budget.noVendor"))}</option>` +
      vendors.map((v) => `<option value="${v.id}" ${String(sel) === String(v.id) ? "selected" : ""}>${esc(v.name)}</option>`).join("");
    app.innerHTML = `
      <div class="card">
        <h2>${esc(t("budget.title"))}</h2>
        <div class="summary">
          <div class="card"><b>${money(totalEst)}</b><br>${esc(t("budget.totalEstimated"))}</div>
          <div class="card"><b>${money(totalAct)}</b><br>${esc(t("budget.totalActual"))}</div>
          <div class="card"><b>${money(totalEst - totalAct)}</b><br>${esc(t("budget.remaining"))}</div>
        </div>
        <div class="table-wrap">
        <table>
          <thead><tr>
            <th>${esc(t("budget.category"))}</th><th>${esc(t("budget.item"))}</th>
            <th>${esc(t("budget.estimated"))}</th><th>${esc(t("budget.actual"))}</th>
            <th>${esc(t("budget.payments"))}</th>
            <th>${esc(t("budget.vendor"))}</th><th>${esc(t("budget.paid"))}</th>
          </tr></thead>
          <tbody>${items.map((i) => `
            <tr class="item-row" data-row="${i.id}">
              <td data-label="${esc(t("budget.category"))}">${esc(i.category)}</td>
              <td data-label="${esc(t("budget.item"))}">${esc(i.name)}</td>
              <td class="nowrap" data-label="${esc(t("budget.estimated"))}">${money(i.estimated_cost)}</td>
              <td class="nowrap" data-label="${esc(t("budget.actual"))}">${money(i.effective_actual_cost)}</td>
              <td class="nowrap" data-label="${esc(t("budget.payments"))}">${money(i.paid_total)}${i.remaining !== null ? ` / ${money(num(i.paid_total) + num(i.remaining))}` : ""}</td>
              <td data-label="${esc(t("budget.vendor"))}">${i.vendor ? esc(i.vendor.name) : "?"}</td>
              <td data-label="${esc(t("budget.paid"))}"><span class="badge ${i.paid ? "status-done" : ""}">${esc(i.paid ? t("budget.paid") : t("budget.unpaid"))}</span></td>
            </tr>
            <tr class="item-actions" data-row-actions="${i.id}">
              <td colspan="7">
                <button class="small" data-toggle-paid="${i.id}">${esc(i.paid ? t("budget.markUnpaid") : t("budget.markPaid"))}</button>
                <button class="small ghost" data-manage-payments="${i.id}">${esc(t("budget.managePayments"))}</button>
                <button class="small ghost" data-edit-budget="${i.id}">${esc(t("budget.edit"))}</button>
                <button class="small ghost" data-del-budget="${i.id}">${esc(t("common.delete"))}</button>
              </td>
            </tr>`).join("") || `<tr><td colspan="7" class="muted">${esc(t("budget.empty"))}</td></tr>`}</tbody>
        </table>
        </div>
        <form id="budget-form" class="inline-form">
          <div class="row">
            <label>${esc(t("budget.category"))} <input name="category" list="category-list" autocomplete="off" required></label>
            <label>${esc(t("budget.item"))} <input name="name" required></label>
          </div>
          <div class="row">
            <label>${esc(t("budget.estimated"))} <input name="estimated_cost" type="number" step="0.01" min="0"></label>
            <label>${esc(t("budget.actual"))} <input name="actual_cost" type="number" step="0.01" min="0"></label>
            <label>${esc(t("budget.vendor"))} <select name="vendor_id">${vendorOptions("")}</select></label>
          </div>
          <button class="primary">${esc(t("budget.add"))}</button>
        </form>
        ${categoryDatalist(categories)}
      </div>`;

    $("#budget-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      for (const k of Object.keys(body)) if (body[k] === "") delete body[k];
      await api("/budget-items", { method: "POST", body });
      delete state.cache.budget; route(); toast(t("budget.added"));
    });
    document.querySelectorAll("[data-del-budget]").forEach((b) =>
      b.addEventListener("click", async () => {
        if (!confirm(t("budget.confirmDel"))) return;
        await api("/budget-items/" + b.dataset.delBudget, { method: "DELETE" });
        delete state.cache.budget; route();
      }));
    document.querySelectorAll("[data-toggle-paid]").forEach((b) =>
      b.addEventListener("click", async () => {
        const i = items.find((x) => x.id === Number(b.dataset.togglePaid));
        if (!i) return;
        await api("/budget-items/" + i.id, { method: "PUT", body: { paid: !i.paid } });
        delete state.cache.budget; route();
      }));
    document.querySelectorAll("[data-edit-budget]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = items.find((x) => x.id === Number(b.dataset.editBudget));
        if (!i) return;
        const dataRow = document.querySelector(`tr[data-row="${i.id}"]`);
        const actionsRow = document.querySelector(`tr[data-row-actions="${i.id}"]`);
        actionsRow.remove();
        dataRow.classList.remove("item-row");
        dataRow.innerHTML = `
          <td colspan="7">
            <form class="inline-form" id="budget-edit-form">
              <div class="row">
                <label>${esc(t("budget.category"))} <input name="category" list="category-list" autocomplete="off" value="${esc(i.category)}" required></label>
                <label>${esc(t("budget.item"))} <input name="name" value="${esc(i.name)}" required></label>
              </div>
              <div class="row">
                <label>${esc(t("budget.estimated"))} <input name="estimated_cost" type="number" step="0.01" min="0" value="${i.estimated_cost ?? ""}"></label>
                <label>${esc(t("budget.actual"))} <input name="actual_cost" type="number" step="0.01" min="0" value="${i.actual_cost ?? ""}"></label>
                <label>${esc(t("budget.vendor"))} <select name="vendor_id">${vendorOptions(i.vendor_id)}</select></label>
              </div>
              <button class="primary">${esc(t("common.save"))}</button>
              <button type="button" class="ghost" id="budget-edit-cancel">${esc(t("common.cancel"))}</button>
            </form>
          </td>`;
        $("#budget-edit-cancel").addEventListener("click", route);
        $("#budget-edit-form").addEventListener("submit", async (e) => {
          e.preventDefault();
          const body = Object.fromEntries(new FormData(e.target).entries());
          if (!body.vendor_id) body.vendor_id = null;
          if (body.estimated_cost === "") body.estimated_cost = null;
          if (body.actual_cost === "") body.actual_cost = null;
          try {
            await api("/budget-items/" + i.id, { method: "PUT", body });
            delete state.cache.budget; route(); toast(t("budget.saved"));
          } catch (err) { toast(err.message); }
        });
      }));
    document.querySelectorAll("[data-manage-payments]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = items.find((x) => x.id === Number(b.dataset.managePayments));
        if (!i) return;
        const payments = i.payments || [];
        const dataRow = document.querySelector(`tr[data-row="${i.id}"]`);
        const actionsRow = document.querySelector(`tr[data-row-actions="${i.id}"]`);
        actionsRow.remove();
        dataRow.classList.remove("item-row");
        dataRow.innerHTML = `
          <td colspan="7">
            <div class="row" style="justify-content:space-between;align-items:baseline">
              <b>${esc(i.category)} - ${esc(i.name)}</b>
              <span class="muted">${money(i.paid_total)} ${esc(t("budget.paid")).toLowerCase()}${i.remaining !== null ? `, ${money(i.remaining)} ${esc(t("budget.remainingShort"))}` : ""}</span>
            </div>
            <div class="table-wrap">
            <table>
              <thead><tr>
                <th>${esc(t("budget.paymentDate"))}</th><th>${esc(t("budget.paymentAmount"))}</th>
                <th>${esc(t("budget.paymentNote"))}</th><th></th>
              </tr></thead>
              <tbody>${payments.map((p) => `<tr>
                <td class="nowrap">${esc(p.paid_at || "?")}</td>
                <td class="nowrap">${money(p.amount)}</td>
                <td>${p.note ? esc(p.note) : "?"}</td>
                <td class="actions"><button type="button" class="small ghost" data-del-payment="${p.id}">${esc(t("common.delete"))}</button></td>
              </tr>`).join("") || `<tr><td colspan="4" class="muted">${esc(t("budget.noPayments"))}</td></tr>`}</tbody>
            </table>
            </div>
            <form class="inline-form" id="payment-add-form">
              <div class="row">
                <label>${esc(t("budget.paymentAmount"))} <input name="amount" type="number" step="0.01" min="0.01" required></label>
                <label>${esc(t("budget.paymentDate"))} <input name="paid_at" type="date"></label>
                <label>${esc(t("budget.paymentNote"))} <input name="note"></label>
              </div>
              <button class="primary">${esc(t("budget.addPayment"))}</button>
              <button type="button" class="ghost" id="payment-close">${esc(t("common.cancel"))}</button>
            </form>
          </td>`;
        $("#payment-close").addEventListener("click", route);
        $("#payment-add-form").addEventListener("submit", async (e) => {
          e.preventDefault();
          const body = Object.fromEntries(new FormData(e.target).entries());
          for (const k of Object.keys(body)) if (body[k] === "") delete body[k];
          try {
            await api("/budget-items/" + i.id + "/payments", { method: "POST", body });
            delete state.cache.budget; route(); toast(t("budget.paymentAdded"));
          } catch (err) { toast(err.message); }
        });
        document.querySelectorAll("[data-del-payment]").forEach((d) =>
          d.addEventListener("click", async () => {
            if (!confirm(t("budget.paymentConfirmDel"))) return;
            await api("/budget-items/" + i.id + "/payments/" + d.dataset.delPayment, { method: "DELETE" });
            delete state.cache.budget; route();
          }));
      }));
  }

  /* ---------- vendors ---------- */

  async function viewVendors() {
    if (!state.cache.vendorsList) state.cache.vendorsList = list((await api("/vendors")), "vendors");
    if (!state.cache.budget) state.cache.budget = list((await api("/budget-items")), "items");
    const vendors = state.cache.vendorsList;
    const categories = categoryList(state.cache.budget, vendors);
    const statusBadge = { contacted: "badge", booked: "badge status-doing", paid: "badge status-done" };
    const money = (v) => (v === null || v === undefined || v === "" ? "?" : "€ " + Number(v).toFixed(2));
    const statusSelect = (sel) => ["contacted", "booked", "paid"]
      .map((s) => `<option value="${s}" ${sel === s ? "selected" : ""}>${esc(t("vendors.status_" + s))}</option>`).join("");
    app.innerHTML = `
      <div class="card">
        <h2>${esc(t("vendors.title"))}</h2>
        <table>
          <thead><tr>
            <th>${esc(t("common.name"))}</th><th>${esc(t("vendors.category"))}</th>
            <th>${esc(t("vendors.contact"))}</th><th>${esc(t("vendors.status"))}</th>
            <th>${esc(t("vendors.cost"))}</th><th></th>
          </tr></thead>
          <tbody>${vendors.map((v) => `<tr>
            <td>${esc(v.name)}${v.notes ? `<br><span class="muted">${esc(v.notes)}</span>` : ""}</td>
            <td>${esc(v.category || "")}</td>
            <td>${esc(v.contact || "")}</td>
            <td><span class="${statusBadge[v.status] || "badge"}">${esc(t("vendors.status_" + v.status))}</span></td>
            <td>${money(v.cost)}</td>
            <td class="actions">
              <button class="small ghost" data-edit-vendor="${v.id}">${esc(t("vendors.edit"))}</button>
              <button class="small ghost" data-del-vendor="${v.id}">${esc(t("common.delete"))}</button>
            </td></tr>`).join("") || `<tr><td colspan="6" class="muted">${esc(t("vendors.empty"))}</td></tr>`}</tbody>
        </table>
        <form id="vendor-form" class="inline-form">
          <div class="row">
            <label>${esc(t("common.name"))} <input name="name" required></label>
            <label>${esc(t("vendors.category"))} <input name="category" list="category-list" autocomplete="off"></label>
            <label>${esc(t("vendors.status"))} <select name="status">${statusSelect("contacted")}</select></label>
          </div>
          <div class="row">
            <label>${esc(t("vendors.contact"))} <input name="contact"></label>
            <label>${esc(t("vendors.cost"))} <input name="cost" type="number" step="0.01" min="0"></label>
          </div>
          <label>${esc(t("vendors.notes"))} <textarea name="notes"></textarea></label>
          <button class="primary">${esc(t("vendors.add"))}</button>
        </form>
        ${categoryDatalist(categories)}
      </div>`;

    $("#vendor-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      for (const k of Object.keys(body)) if (body[k] === "") delete body[k];
      await api("/vendors", { method: "POST", body });
      delete state.cache.vendorsList; delete state.cache.vendors; route(); toast(t("vendors.added"));
    });
    document.querySelectorAll("[data-del-vendor]").forEach((b) =>
      b.addEventListener("click", async () => {
        if (!confirm(t("vendors.confirmDel"))) return;
        await api("/vendors/" + b.dataset.delVendor, { method: "DELETE" });
        delete state.cache.vendorsList; delete state.cache.vendors; route();
      }));
    document.querySelectorAll("[data-edit-vendor]").forEach((b) =>
      b.addEventListener("click", () => {
        const v = vendors.find((x) => x.id === Number(b.dataset.editVendor));
        if (!v) return;
        b.closest("tr").innerHTML = `
          <td colspan="6">
            <form class="inline-form" id="vendor-edit-form">
              <div class="row">
                <label>${esc(t("common.name"))} <input name="name" value="${esc(v.name)}" required></label>
                <label>${esc(t("vendors.category"))} <input name="category" list="category-list" autocomplete="off" value="${esc(v.category || "")}"></label>
                <label>${esc(t("vendors.status"))} <select name="status">${statusSelect(v.status)}</select></label>
              </div>
              <div class="row">
                <label>${esc(t("vendors.contact"))} <input name="contact" value="${esc(v.contact || "")}"></label>
                <label>${esc(t("vendors.cost"))} <input name="cost" type="number" step="0.01" min="0" value="${v.cost ?? ""}"></label>
              </div>
              <label>${esc(t("vendors.notes"))} <textarea name="notes">${esc(v.notes || "")}</textarea></label>
              <button class="primary">${esc(t("common.save"))}</button>
              <button type="button" class="ghost" id="vendor-edit-cancel">${esc(t("common.cancel"))}</button>
            </form>
          </td>`;
        $("#vendor-edit-cancel").addEventListener("click", route);
        $("#vendor-edit-form").addEventListener("submit", async (e) => {
          e.preventDefault();
          const body = Object.fromEntries(new FormData(e.target).entries());
          if (body.cost === "") body.cost = null;
          try {
            await api("/vendors/" + v.id, { method: "PUT", body });
            delete state.cache.vendorsList; delete state.cache.vendors; route(); toast(t("vendors.saved"));
          } catch (err) { toast(err.message); }
        });
      }));
  }

  /* ---------- registry (couple side) ---------- */

  async function viewRegistryAdmin() {
    if (!state.cache.registry) state.cache.registry = list((await api("/registry-items")), "items");
    const items = state.cache.registry;
    const money = (v) => (v === null || v === undefined || v === "" ? "?" : "€ " + Number(v).toFixed(2));
    app.innerHTML = `
      <div class="card">
        <h2>${esc(t("registry.title"))}</h2>
        <p class="muted">${esc(t("registry.hint"))}</p>
        <table>
          <thead><tr>
            <th>${esc(t("registry.name"))}</th><th>${esc(t("registry.price"))}</th>
            <th>${esc(t("registry.claimedBy"))}</th><th></th>
          </tr></thead>
          <tbody>${items.map((i) => `<tr>
            <td>${esc(i.name)}${i.description ? `<br><span class="muted">${esc(i.description)}</span>` : ""}${i.url ? `<br><a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.url)}</a>` : ""}</td>
            <td>${money(i.price)}</td>
            <td>${i.claimed_by ? esc(i.claimed_by.name || "") : `<span class="muted">${esc(t("registry.unclaimed"))}</span>`}</td>
            <td class="actions">
              <button class="small ghost" data-edit-registry="${i.id}">${esc(t("registry.edit"))}</button>
              <button class="small ghost" data-del-registry="${i.id}">${esc(t("common.delete"))}</button>
            </td></tr>`).join("") || `<tr><td colspan="4" class="muted">${esc(t("registry.empty"))}</td></tr>`}</tbody>
        </table>
        <form id="registry-form" class="inline-form">
          <div class="row">
            <label>${esc(t("registry.name"))} <input name="name" required></label>
            <label>${esc(t("registry.price"))} <input name="price" type="number" step="0.01" min="0"></label>
          </div>
          <label>${esc(t("registry.url"))} <input name="url" type="url" placeholder="https://…"></label>
          <label>${esc(t("registry.description"))} <textarea name="description"></textarea></label>
          <button class="primary">${esc(t("registry.add"))}</button>
        </form>
      </div>`;

    $("#registry-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      for (const k of Object.keys(body)) if (body[k] === "") delete body[k];
      await api("/registry-items", { method: "POST", body });
      delete state.cache.registry; route(); toast(t("registry.added"));
    });
    document.querySelectorAll("[data-del-registry]").forEach((b) =>
      b.addEventListener("click", async () => {
        if (!confirm(t("registry.confirmDel"))) return;
        await api("/registry-items/" + b.dataset.delRegistry, { method: "DELETE" });
        delete state.cache.registry; route();
      }));
    document.querySelectorAll("[data-edit-registry]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = items.find((x) => x.id === Number(b.dataset.editRegistry));
        if (!i) return;
        b.closest("tr").innerHTML = `
          <td colspan="4">
            <form class="inline-form" id="registry-edit-form">
              <div class="row">
                <label>${esc(t("registry.name"))} <input name="name" value="${esc(i.name)}" required></label>
                <label>${esc(t("registry.price"))} <input name="price" type="number" step="0.01" min="0" value="${i.price ?? ""}"></label>
              </div>
              <label>${esc(t("registry.url"))} <input name="url" type="url" value="${esc(i.url || "")}"></label>
              <label>${esc(t("registry.description"))} <textarea name="description">${esc(i.description || "")}</textarea></label>
              <button class="primary">${esc(t("common.save"))}</button>
              <button type="button" class="ghost" id="registry-edit-cancel">${esc(t("common.cancel"))}</button>
            </form>
          </td>`;
        $("#registry-edit-cancel").addEventListener("click", route);
        $("#registry-edit-form").addEventListener("submit", async (e) => {
          e.preventDefault();
          const body = Object.fromEntries(new FormData(e.target).entries());
          if (!body.url) body.url = null;
          if (body.price === "") body.price = null;
          try {
            await api("/registry-items/" + i.id, { method: "PUT", body });
            delete state.cache.registry; route(); toast(t("registry.saved"));
          } catch (err) { toast(err.message); }
        });
      }));
  }

  async function viewMoodboard() {
    if (!state.cache.moodboard) state.cache.moodboard = list((await api("/moodboard")), "items", "moodboard");
    if (!state.cache.storage) state.cache.storage = (await api("/storage")).storage;
    const items = state.cache.moodboard;
    const noStorage = !state.cache.storage.driver;
    app.innerHTML = `
      <div class="card">
        <h2>${esc(t("moodboard.title"))}</h2>
        <p class="muted">${esc(t("moodboard.styleHint"))}</p>
        ${noStorage ? `<p class="muted" style="color:#b23b3b">${esc(t("moodboard.noStorage"))} <a href="#/storage">${esc(t("nav.storage"))}</a></p>` : ""}
        <div class="drop-zone" id="mood-drop">${esc(t("moodboard.dropHint"))}</div>
        <div class="toolbar">
          <input type="file" id="mood-file" accept="image/*" multiple hidden ${noStorage ? "disabled" : ""}>
          <button class="primary small" id="mood-file-btn" ${noStorage ? "disabled" : ""}>${esc(t("moodboard.addImages"))}</button>
          <span class="muted">${esc(t("moodboard.orUrl"))}</span>
          <input type="url" id="mood-url" placeholder="https://…" style="width:auto;min-width:220px">
          <button class="small" id="mood-url-btn">${esc(t("moodboard.addUrl"))}</button>
          <input type="color" id="mood-color" value="#8e4460">
          <button class="small" id="mood-color-btn">${esc(t("moodboard.addColor"))}</button>
        </div>
        <div class="mood-grid">${items.map((m, i) => moodTile(m, i, items.length)).join("") || `<p class="muted">${esc(t("moodboard.empty"))}</p>`}</div>
      </div>`;

    $("#mood-file-btn").addEventListener("click", () => $("#mood-file").click());
    $("#mood-file").addEventListener("change", (e) => {
      uploadImages([...e.target.files]);
      e.target.value = "";
    });
    $("#mood-drop").addEventListener("click", () => $("#mood-file").click());
    $("#mood-url-btn").addEventListener("click", async () => {
      const url = $("#mood-url").value.trim();
      if (!url) return;
      await api("/moodboard", { method: "POST", body: { type: "image", payload: { url } } });
      delete state.cache.moodboard; route(); toast(t("common.added"));
    });
    $("#mood-color-btn").addEventListener("click", async () => {
      await api("/moodboard", { method: "POST", body: { type: "color", payload: { color: $("#mood-color").value } } });
      delete state.cache.moodboard; route(); toast(t("common.added"));
    });
    const move = async (id, dir) => {
      const ids = items.map((m) => m.id);
      const i = ids.indexOf(Number(id));
      const j = i + dir;
      if (j < 0 || j >= ids.length) return;
      [ids[i], ids[j]] = [ids[j], ids[i]];
      await api("/moodboard/reorder", { method: "PUT", body: { ids } });
      delete state.cache.moodboard; route();
    };
    document.querySelectorAll("[data-up]").forEach((b) => b.addEventListener("click", () => move(b.dataset.up, -1)));
    document.querySelectorAll("[data-down]").forEach((b) => b.addEventListener("click", () => move(b.dataset.down, 1)));
    const grid = $(".mood-grid");
    let dragId = null;
    grid.querySelectorAll(".mood-tile").forEach((tile) => {
      tile.addEventListener("dragstart", (e) => {
        dragId = Number(tile.dataset.id);
        tile.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
        try { e.dataTransfer.setData("text/plain", String(dragId)); } catch (err) {}
      });
      tile.addEventListener("dragend", () => {
        dragId = null;
        grid.querySelectorAll(".mood-tile").forEach((t) => t.classList.remove("dragging", "drop-target"));
      });
      tile.addEventListener("dragover", (e) => {
        if (dragId === null || Number(tile.dataset.id) === dragId) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        tile.classList.add("drop-target");
      });
      tile.addEventListener("dragleave", () => tile.classList.remove("drop-target"));
      tile.addEventListener("drop", async (e) => {
        e.preventDefault();
        tile.classList.remove("drop-target");
        const overId = Number(tile.dataset.id);
        if (dragId === null || overId === dragId) return;
        const ids = items.map((m) => m.id);
        const from = ids.indexOf(dragId);
        const to = ids.indexOf(overId);
        if (from < 0 || to < 0) return;
        ids.splice(to, 0, ids.splice(from, 1)[0]);
        dragId = null;
        try {
          await api("/moodboard/reorder", { method: "PUT", body: { ids } });
          delete state.cache.moodboard; route();
        } catch (err) { toast(err.message); }
      });
    });
    document.querySelectorAll("[data-hdr]").forEach((b) =>
      b.addEventListener("click", async () => {
        const m = items.find((x) => x.id === Number(b.dataset.hdr));
        if (!m) return;
        try {
          await api("/moodboard/" + m.id, { method: "PUT", body: { header: !m.header } });
          delete state.cache.moodboard; route();
        } catch (err) { toast(err.message); }
      }));
    document.querySelectorAll("[data-del-m]").forEach((b) =>
      b.addEventListener("click", async () => {
        if (!confirm(t("moodboard.confirmDel"))) return;
        try {
          await api("/moodboard/" + b.dataset.delM, { method: "DELETE" });
          delete state.cache.moodboard; route();
        } catch (err) { toast(err.message); }
      }));
  }

  /* ---------- invitation ---------- */

  async function viewInvitation() {
    if (!state.cache.invitation) state.cache.invitation = (await api("/invitation")).invitation;
    const inv = state.cache.invitation;
    const schedule = Array.isArray(inv.schedule)
      ? inv.schedule.map((s) => `${s.time || ""}|${s.label || s.title || ""}`).join("\n")
      : "";
    const tr = (v) => (typeof v === "string" ? { nl: v } : (v || {}));
    const trTexts = Object.fromEntries(["headline", "intro", "story", "dresscode"].map((k) => [k, tr(inv[k])]));
    const edVal = (code) => (inv.email_text && inv.email_text[code]) || (inv.email_text_defaults || {})[code] || "";
    const langNames = { nl: "Nederlands", fr: "Français", en: "English" };
    const langBlock = (code) => {
      const f = (base) => trTexts[base][code] || "";
      return `
      <fieldset class="lang-block${code === "nl" ? "" : " hidden"}" data-lang="${code}">
        <legend>${langNames[code]}</legend>
        <label>${esc(t("invitation.headline"))} <input name="headline_${code}" value="${esc(f("headline"))}"></label>
        <label>${esc(t("invitation.intro"))} <textarea name="intro_${code}">${esc(f("intro"))}</textarea></label>
        <label>${esc(t("invitation.story"))} <textarea name="story_${code}">${esc(f("story"))}</textarea></label>
        <label>${esc(t("invitation.dresscode"))} <input name="dresscode_${code}" value="${esc(f("dresscode"))}"></label>
        <label>${esc(t("invitation.emailText"))}</label>
        <div class="ed-bar">
          <button type="button" data-ed="bold" data-ed-for="email-ed-${code}"><b>B</b></button>
          <button type="button" data-ed="italic" data-ed-for="email-ed-${code}"><i>I</i></button>
          <button type="button" data-ed="underline" data-ed-for="email-ed-${code}"><u>U</u></button>
          <button type="button" data-ed="insertUnorderedList" data-ed-for="email-ed-${code}">&bull;&ndash;</button>
          <button type="button" data-ed="createLink" data-ed-for="email-ed-${code}">&#128279;</button>
          <button type="button" data-token="{name}" data-ed-for="email-ed-${code}">{name}</button>
          <button type="button" data-token="{link}" data-ed-for="email-ed-${code}">{link}</button>
          <button type="button" data-token="{date}" data-ed-for="email-ed-${code}">{date}</button>
        </div>
        <div id="email-ed-${code}" class="email-ed" contenteditable="true">${edVal(code)}</div>
        <p class="muted" style="margin:4px 0 0">${esc(t("invitation.emailTextHint"))}</p>
      </fieldset>`;
    };
    app.innerHTML = `
      <div class="card">
        <h2>${esc(t("invitation.title"))}</h2>
        <p class="muted">${esc(t("invitation.published"))}: <b>${esc(inv.published ? t("common.yes") : t("common.no"))}</b>${inv.published_at ? " (" + esc(String(inv.published_at).slice(0, 10)) + ")" : ""}
        ${inv.published ? ` · ${esc(t("invitation.guestsSee"))}` : ""}</p>
        <form id="inv-form">
          <div class="row">
            <label>${esc(t("invitation.slug"))} <input name="slug" value="${esc(inv.slug || "")}" placeholder="sue-en-ferry"></label>
            <label>${esc(t("invitation.rsvpBefore"))} <input type="date" name="rsvp_by" value="${fmtDate(inv.rsvp_by)}"></label>
          </div>
          <div class="row">
            <label>${esc(t("invitation.rsvpClosesAt"))} <input type="datetime-local" name="rsvp_closes_at" value="${esc(inv.rsvp_closes_at || "")}"></label>
            <label>${esc(t("invitation.photosVisibleFrom"))} <input type="datetime-local" name="photos_visible_from" value="${esc(inv.photos_visible_from || "")}"></label>
          </div>
          <div class="row">
            <label>${esc(t("invitation.emailAt"))} <input type="datetime-local" name="invite_email_at" value="${esc(inv.invite_email_at || "")}"></label>
            <p class="muted" style="margin:4px 0 0">
              ${inv.invite_email_sent_at
                ? `${esc(t("invitation.emailSentAt"))} ${esc(String(inv.invite_email_sent_at).slice(0, 16).replace("T", " "))}`
                : esc(t("invitation.emailCount").replace("{s}", inv.invite_email_counts?.sent ?? 0).replace("{t}", inv.invite_email_counts?.total ?? 0))}
              <button type="button" class="ghost small" id="invite-email-btn">${esc(t("invitation.emailSendNow"))}</button>
            </p>
          </div>
          <p class="muted">${esc(t("invitation.langHint"))}</p>
          <div class="tabs" id="lang-tabs">
            ${["nl", "fr", "en"].map((code) => `<button type="button" class="tab${code === "nl" ? " active" : ""}" data-lang="${code}">${langNames[code]}</button>`).join("")}
          </div>
          ${["nl", "fr", "en"].map(langBlock).join("")}
          <div class="row">
            <label>${esc(t("invitation.scheduleHelp"))}
              <textarea name="schedule" placeholder="${esc(t("invitation.schedulePh")).replace(/\n/g, "&#10;")}">${esc(schedule)}</textarea></label>
            <label>${esc(t("invitation.heroImage"))} <input type="file" name="image" accept="image/*,video/mp4,video/webm"></label>
            <p class="muted" style="margin:4px 0 0">${esc(t("invitation.heroVideoHint"))}</p>
          </div>
          <div class="row">
            <label>&nbsp;${inv.hero_url ? (inv.hero_type === "video" ? `<video src="${esc(inv.hero_url)}" style="max-width:160px;border-radius:8px" muted loop autoplay playsinline></video>` : `<img src="${esc(inv.hero_url)}" style="max-width:120px;border-radius:8px">`) : ""}</label>
          </div>
          <button class="primary">${esc(t("common.save"))}</button>
          <button type="button" id="publish-btn" class="ghost">${esc(inv.published ? t("invitation.unpublish") : t("invitation.publishNow"))}</button>
        </form>
      </div>`;

    $("#lang-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".tab");
      if (!btn) return;
      document.querySelectorAll("#lang-tabs .tab").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".lang-block").forEach((f) => f.classList.toggle("hidden", f.dataset.lang !== btn.dataset.lang));
    });
    document.querySelectorAll("[data-ed]").forEach((btn) =>
      btn.addEventListener("mousedown", (e) => {
        e.preventDefault();
        const ed = document.getElementById(btn.dataset.edFor);
        if (!ed) return;
        ed.focus();
        const val = btn.dataset.ed === "createLink" ? (prompt(t("common.linkPrompt")) || "") : null;
        document.execCommand(btn.dataset.ed, false, val);
      }));
    document.querySelectorAll("[data-token]").forEach((btn) =>
      btn.addEventListener("mousedown", (e) => {
        e.preventDefault();
        const ed = document.getElementById(btn.dataset.edFor);
        if (!ed) return;
        ed.focus();
        document.execCommand("insertText", false, btn.dataset.token);
      }));
    $("#inv-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const trField = (base) => Object.fromEntries(["nl", "fr", "en"].map((code) => [code, f.get(base + "_" + code) || null]));
      const edDefaults = inv.email_text_defaults || {};
      const emailText = Object.fromEntries(["nl", "fr", "en"].map((code) => {
        const html = ($("#email-ed-" + code).innerHTML || "").trim();
        return [code, html && html !== (edDefaults[code] || "").trim() ? html : null];
      }));
      const body = {
        slug: f.get("slug") || undefined,
        headline: trField("headline"),
        intro: trField("intro"),
        story: trField("story"),
        dresscode: trField("dresscode"),
        rsvp_by: f.get("rsvp_by") || null,
        rsvp_closes_at: f.get("rsvp_closes_at") || null,
        photos_visible_from: f.get("photos_visible_from") || null,
        invite_email_at: f.get("invite_email_at") || null,
        email_text: emailText,
        schedule: (f.get("schedule") || "").split("\n").map((line) => {
          const [time, ...rest] = line.split("|");
          return { time: time.trim(), label: rest.join("|").trim() };
        }).filter((s) => s.time || s.label),
      };
      const file = f.get("image");
      try {
        let saved = await api("/invitation", { method: "PUT", body });
        if (file && file.size) {
          const fd = new FormData();
          fd.append("image", file);
          saved = await api("/invitation/hero", { method: "POST", body: fd });
        }
        state.cache.invitation = saved.invitation || saved;
        route(); toast(t("invitation.invSaved"));
      } catch (ex) {
        toast(ex.message);
      }
    });
    $("#publish-btn").addEventListener("click", async () => {
      const next = !state.cache.invitation.published;
      const res = await api("/invitation/publish", { method: "POST", body: { published: next } });
      state.cache.invitation = res.invitation || res;
      route(); toast(next ? t("invitation.publishedToast") : t("invitation.unpublishedToast"));
    });
    $("#invite-email-btn").addEventListener("click", async () => {
      try {
        const res = await api("/invitation/invite-email", { method: "POST" });
        state.cache.invitation = res.invitation || state.cache.invitation;
        route();
        toast(res.pending > 0
          ? t("invitation.emailFailed").replace("{p}", res.pending)
          : t("invitation.emailToast"));
      } catch (err) {
        toast(err.message);
      }
    });
  }

  /* ---------- login & language ---------- */

  $("#lang-select").addEventListener("change", (e) => {
    state.lang = e.target.value;
    localStorage.setItem(LANG_KEY, state.lang);
    applyStatic();
    if (state.token) route();
  });

  $("#login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = $("#login-error");
    err.classList.add("hidden");
    const body = Object.fromEntries(new FormData(e.target).entries());
    try {
      const res = await api("/auth/login", { method: "POST", body });
      state.token = res.token;
      localStorage.setItem(TOKEN_KEY, res.token);
      const me = await api("/auth/me");
      state.slug = (list(me.weddings)[0] || {}).slug || "";
      localStorage.setItem(SLUG_KEY, state.slug);
      state.cache = {};
      boot();
    } catch (ex) {
      err.textContent = t("login.failed") + ": " + ex.message;
      err.classList.remove("hidden");
    }
  });

  $("#account-btn").addEventListener("click", () => { location.hash = "#/account"; });
  $("#logout-btn").addEventListener("click", logout);
  applyStatic();
  boot();
})();
