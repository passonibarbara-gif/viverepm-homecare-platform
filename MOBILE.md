# Vivere PM — app unica (demo)

La pagina alla radice e il pacchetto Capacitor mostrano tutti e tre i profili (proprietario, operatore, admin). L'accesso è dimostrativo; il browser non fornisce autenticazione né isolamento reale dei dati. Non utilizzare per clienti reali.

Con Node 22 o successivo eseguire `npm ci` e `npm run native` una sola volta per generare i progetti Capacitor Android e iOS. Per aggiornare le risorse usare `npm run sync`; `npm run build` copia la demo autosufficiente in `www/index.html`. Aprire con `npx cap open android` oppure `npx cap open ios` su macOS con Xcode.

Identificativo provvisorio `it.viverepm.proprietari`. Prima della distribuzione confermare il bundle ID e predisporre autenticazione reale (ruoli sul server, password temporanea e MFA admin), storage sicuro, biometria nativa, push Firebase, foto e documenti, traduzione con approvazione, gestione bonifici, privacy e firma. Il pacchetto attuale è solo un prototipo.
