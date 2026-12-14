# Refleksjon – JavaScript og DOM

Skriv korte svar under hvert punkt. Én til tre setninger holder.

## Del 1 – BreiLAN

**Hvilke oppgaver ble du ferdig med?**

> Alle

**Hva er DOM? Forklar med egne ord.**

> Ett oppsett av alle elementer på en html side dere alle elementer har en forelder,  
> det ligner veldig på node-tree som man har i Godot så jeg var greit for meg å forstå

**Hvordan vet koden din at en knapp er trykket?**

> Med å bruke en eventlisener på kanppen som man får tak i med document.getElementById, så kan eventlisener kjøre kode/funksjoner ved bestemte hendelser.  
> En av disse hendelsene kan være at knappen blir trykket.

## Del 2 – Bollefabrikken

**Hvilke oppgaver ble du ferdig med?**

> Alle

**Hva gjør `setInterval`?**

> Gjentar koden/funkjsonen som er skrevet med et sett mellomrom som man definerer med millisekunds nøyaktighet.  
> En den venter også til at cpu-en har ledig rom for å utføre funskjonen, så hvis man har en while(true){...}  
> så blir programet å prioritere den istedenfor setInterval som står utenfor while løkken.

**Hvorfor er det lurt å ha én funksjon (`oppdaterSkjerm`) som oppdaterer skjermen?**

> Sånn at man trenger bare å skrive koden for å oppdatere skjermen en gang for alle objekter på html siden,  
> så kan man enkelt bare bruke funksjonen når man trenger å oppdatere hva som helst på skjermen.

## Til slutt

**Hvilken del av koden er du mest fornøyd med, og hvorfor?**

> Systemet mitt som holder styr på de nyligste trykkene i tid og rengner ut gjennomsnittet på dem,  
> siden det er egentlig noe nytt for meg å kode innen rytme og timmings.

**Hva var vanskeligst, og hvordan løste du det?**

> Jeg ville orginalt ha et sangen loopa perfekt og at man måtte time trykkene avhening av beaten,  
> men det ble for vanskelig for meg å synke timingen i ms til bpm-en til sangen, så da gjorde jeg  
> at man trengete bare å ha en bra timing uavhening av beaten.

**Hva gjorde du for å gjøre nettsiden eller spillet lett å bruke? (for eksempel tydelige tekster eller meldinger til brukeren)**

> Tydelig tekst med farge og størelse, knapper for å forklare hvordan spillet fungerer, musikk for å gjøre det lettere å trykke konsistant
