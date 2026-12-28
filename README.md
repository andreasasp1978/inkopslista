# Inköpslista

Lägg till en vara och välj avdelning. Under **Hantera butiksvarv** skriver du avdelningarna i den ordning du brukar gå, en per rad. Välj **Kopiera till ny butik** för att spara ett separat varv. Samma inköpslista sorteras efter den valda butiken. Varor vars avdelning saknas i det valda varvet hamnar under **Övrigt**. Ge motsvarande avdelningar samma namn i olika butiker för att varorna ska sorteras rätt.

Listan och butiksvarven sparas lokalt på enheten.

Välj **Klistra in inköpslista** för att importera flera varor samtidigt. Klistra in en vara per rad, granska avdelningarna och välj sedan **Lägg till**. Mängder följer med och kända varor sorteras enligt den valda butiken.

## Publicera på GitHub Pages

1. Skapa ett publikt GitHub-repo, till exempel `inkopslista`.
2. Lägg filerna i rotmappen på grenen `main`, inklusive `.nojekyll`.
3. Öppna **Settings → Pages**, välj **Deploy from a branch**, sedan **main** och **/(root)** och spara.
4. Öppna länken som visas under **Settings → Pages** när publiceringen är klar.

[GitHubs instruktioner för publicering från en gren](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Installera på mobilen

Öppna Pages-länken i Safari på iPhone eller Chrome på Android. Välj **Lägg till på hemskärmen** i Safaris delningsmeny eller **Installera app** i Chromes meny. Öppna appen från hemskärmen medan du har internet och vänta tills den visar **Redo att användas offline**.

## Prova lokalt

Kör `python -m http.server 8000` i projektmappen och öppna [localhost:8000](http://localhost:8000/). När appen visar att den är redo kan du välja **Offline** i webbläsarens utvecklarverktyg, ladda om och prova att lägga till och bocka av varor.

Vid en ny version behöver cacheversionen i `sw.js` höjas. Stäng gamla appfönster så att den nya versionen kan aktiveras.
