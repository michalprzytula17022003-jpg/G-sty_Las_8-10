# Gęsty Las | 8–10 lat

Minecraft Education • MakeCode • wersja 1.8.0. Wszystkie bloczki rozszerzenia mają polskie nazwy i są w jednej zakładce **Gęsty Las**. Gotowy warunek „jeśli … w przeciwnym razie” jest w kodzie startowym.

## Przygotowanie

Przygotuj dla każdego gracza osobny pusty, płaski świat z włączonymi komendami. Las nadpisuje obszar 41 × 41 bloków, ustawia reguły świata, punkt odrodzenia i poziom trudności. Stań na ziemi w trybie kreatywnym.

Wybierz **Nowy projekt → Rozszerzenia** i wklej tylko adres dla tej grupy. Po zmianie wersji utwórz nowy projekt, bo stary może zachować poprzednią wersję.

`https://github.com/michalprzytula17022003-jpg/G-sty_Las_8-10`

## Kod startowy

Wklej ten kod w widoku JavaScript i wróć do Bloków. W tej wersji dzieci dobudowują grę w trzech misjach. Do próby całej gry użyj pełnego rozwiązania poniżej.

```typescript
ognisko.start(function () {
    ognisko.sprzet()
})
ognisko.kilof(function () {
    ognisko.noc()
})
ognisko.miecz(function () {
    ognisko.ogien(9)
    if (ognisko.wygrana()) {
        ognisko.komunikat("BRAWO!")
    } else {
        ognisko.komunikat("SPRÓBUJ ZNOWU")
    }
    ognisko.koniec()
})
```

Po uruchomieniu **Start → Daj sprzęt** wydaje żelazny kilof i diamentowy miecz, jeśli brakuje ich w ekwipunku. Sprawdź plecak klawiszem **E**. Bloczek **Gdy użyję kilofa** działa też po wpisaniu na czacie `las`. Bloczek **Gdy użyję miecza** odpowiada komendzie `graj`. Używaj przedmiotów prawym przyciskiem w powietrze. Walcz lewym przyciskiem. Komendy wpisuj bez ukośnika.

## Trzy misje

1. W „Gdy użyję kilofa” wstaw „zbuduj las” i „kolory namiotów” nad „ustaw noc”.
2. W „Gdy użyję miecza” wstaw kolejno „fale 4 zombie w fali 3”, „tempo zombie zwykłe” i „Graj przez 60 sekund”. Wepnij je pomiędzy „ustaw ogień na 9” a „jeśli”. Obie liczby ataku można zmieniać od 1 do 6.
3. W części „jeśli wygrana?” dopnij „fajerwerki” i „deszcz diamentów 3” pod „BRAWO!”. Zostaw „koniec gry” pod całym warunkiem.

★ Zmień napis po wygranej albo wybierz wolne tempo. Opcjonalny bloczek „zombie w fali” umieszczony po „fale” zastępuje drugą liczbę wybraną z listy (1, 3 lub 5).

Po każdym uruchomieniu kodu zbuduj las ponownie.

<details>
<summary>Pełne rozwiązanie dla prowadzącego</summary>

```typescript
ognisko.start(function () {
    ognisko.sprzet()
})
ognisko.kilof(function () {
    ognisko.las()
    ognisko.namioty(KoloryNamiotow.CzerwonyNiebieski)
    ognisko.noc()
})
ognisko.miecz(function () {
    ognisko.ogien(9)
    ognisko.fale(4, 3)
    ognisko.tempo(TempoZombie.Zwykle)
    ognisko.graj()
    if (ognisko.wygrana()) {
        ognisko.komunikat("BRAWO!")
        ognisko.pokaz()
        ognisko.diamenty(3)
    } else {
        ognisko.komunikat("SPRÓBUJ ZNOWU")
    }
    ognisko.koniec()
})
```

</details>

## Światła i ochrona obozu

Budowanie lasu automatycznie rozstawia 28 zapalonych świec w 10 miejscach i sadzi 8 skupisk po 3 krzewy świetlikowe. Po zmroku wypatruj świetlików wśród drzew. Podczas walki przelatują też nad polaną. Żaden dodatkowy bloczek ani pakiet nie jest potrzebny.

Od początku odliczania działa tryb przygodowy. Dzieci mogą walczyć mieczem, a zwykłym kilofem nie rozbiją obozu. Po wygranej, przegranej lub poleceniu `stoplas` gra przywraca tryb kreatywny.

## Nocne dźwięki

Od odliczania do końca rundy słychać wiatr, nocne owady i pohukiwanie imitowane niskimi dźwiękami fletu. Wszystko uruchamia się automatycznie. Wystarczy samo rozszerzenie. Dźwięki tła milkną po 60 sekundach, śmierci gracza lub komendzie `stoplas`.

Opcjonalnie prowadzący może użyć pliku `Gesty-Las-Noc.mcpack` z materiałów do zajęć. Otwórz go w Minecraft Education i aktywuj „Gęsty Las – Noc” w pakietach zasobów świata. Po uruchomieniu kodu, przed rundą, wpisz raz na czacie `sowy`. Gra odtworzy specjalnie przygotowaną ścieżkę z szumem drzew, świerszczami i syntezowanymi głosami sów. Wpisz `sowy` ponownie, żeby wrócić do zwykłych dźwięków. Po ponownym uruchomieniu kodu znów działa domyślne tło. Bez pakietu pomiń tę komendę.

## Zasady

Przeżyj 60 sekund razem z odliczaniem. Pierwsza fala rusza po 5 s. Pomruk ostrzega o zombie. Syk i czerwone iskry oznaczają stratę punktu ognia. Gdy ogień zgaśnie, tracisz dodatkową odporność. Nadal możesz wygrać bez pokonania żadnego zombie.

Jeśli coś nie działa, otwórz czat klawiszem T i zrób zrzut komunikatu.
