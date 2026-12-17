# Marek Drygas — 9.0
Rozpakuj ZIP. Do podglądu otwórz index.html lub folder w VS Code i uruchom Live Server. Udostępnianie działa przez HTTPS lub localhost.
## Interakcje
Tematy można zmieniać strzałkami, klawiaturą i gestem w bok. Linki do tematów mają końcówki #mlodzi, #stadion i #obietnice. Przycisk udostępniania całej strony znajduje się w sekcji Kontakt. 
## Przed publikacją
Tekst w pierwszej osobie jest parafrazą, wymaga autoryzacji przez Marka Drygasa. Materiały źródłowe są podlinkowane w treści i w stopce.
1. Portret to rekonstrukcja AI na podstawie zrzutu ekranu. Uzyskaj akceptację kandydata i potwierdź prawa do zdjęcia. Po otrzymaniu oryginału zastąp portret.webp oraz portret-800.webp kwadratowymi wersjami z przezroczystym tłem, zaktualizuj opis źródła i grafikę udostepnij.jpg. Potwierdź biografię, kandydaturę i oznaczenie komitetu.
2. Otwórz lokalnie osobny plik Przygotuj_publikacje.html. Wskaż bieżący index.html, wpisz docelowy adres HTTPS (łącznie z nazwą repozytorium dla domeny github.io). To ustawia bezwzględny URL podglądu 1200 × 630 i adres kanoniczny. Opcjonalnie dodaj materiał do sekcji Moje rozmowy i działalność. Pobierz nowy index.html i zastąp nim plik w folderze. Przy następnej aktualizacji wybierz ostatni zapisany index.html.
3. Na GitHub Pages wgraj zawartość rozpakowanego folderu do głównego katalogu repozytorium kandydata i wybierz main oraz /(root). Zachowaj CNAME, jeśli domena jest już podłączona. Edytor i raporty trzymaj lokalnie.
4. Sprawdź podgląd linku dopiero po publikacji na domenie. Wstęp działa przy otwarciu strony od góry bez fragmentu adresu po znaku # i z wyłączonym ograniczeniem ruchu.
## Weryfikacja lokalna w Chromium
Sprawdzono szerokości 320, 360, 390, 430, 568, 667, 680, 681, 768, 844, 890, 891, 1024, 1366 i 1920 px przy ustawieniach głównego rozmiaru czcionki 100%, 125%, 150%, 175% i 200%. Nie wystąpiło poziome przewijanie strony. Na bardzo wąskim ekranie przy dużym tekście link Kontakt przyjmuje postać ikony koperty z dostępną nazwą.
Impeccable detect i axe-core na stronie głównej bez aktywnego intro, standardowy rozmiar tekstu, 1366×768 i 390×844 — zero zgłoszeń i naruszeń. Sprawdzono też automatyczne zakończenie wstępu i przycisk pomijania.
W repozytorium z wersją 8 wystarczy podmienić index.html, strona.js i styl.css. Testy laboratoryjne nie zastępują ręcznego audytu dostępności i testów na telefonach.
