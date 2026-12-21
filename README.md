# Gęsty Las | 8-10 lat

Rozszerzenie dla Minecraft Education i MakeCode w wersji 1.6.0.
Zawiera jedną kategorię bloczków. Użyj wyłącznie rozszerzenia dla właściwej grupy.

## Przygotowanie

Wybierz osobny, pusty, płaski świat z włączonymi komendami. Las nadpisuje 41 × 41 bloków, a gra ustawia reguły świata, punkt odrodzenia i poziom trudności.
Wybierz **Nowy projekt → Rozszerzenia** i wklej link do gry dla grupy 8-10 lat.

`https://github.com/michalprzytula17022003-jpg/G-sty_Las_8-10`

## Kod startowy
Przełącz na JavaScript, wklej poniższy kod startowy i wróć do Bloków.

```typescript
player.onChat("las", function () {
    ognisko.noc()
})
player.onChat("graj", function () {
    if (ognisko.wygrana()) {
        ognisko.komunikat("BRAWO!")
    } else {
        ognisko.komunikat("SPRÓBUJ ZNOWU")
    }
    ognisko.koniec()
})
```

## Trzy misje

1. Zbuduj obóz i wybierz kolory namiotów.
2. Ustaw liczbę fal i liczbę zombie w każdej fali. Przeżyj minutę.
3. Po wygranej uruchom fajerwerki i deszcz diamentów.

<details>
<summary>Pełne rozwiązanie dla prowadzącego</summary>

```typescript
player.onChat("las", function () {
    ognisko.las()
    ognisko.namioty(KoloryNamiotow.CzerwonyNiebieski)
    ognisko.noc()
})
player.onChat("graj", function () {
    ognisko.ogien(9)
    ognisko.fale(4, 3)
    ognisko.walcz()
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

## Rozgrywka

Wpisz na czacie las. Poczekaj na sygnał, weź miecz i wpisz graj. Walcz lewym przyciskiem. Bloczek „fale … zombie w fali …” ma dwa pola od 1 do 6. Na początek proponujemy 4 fale po 3 zombie i 9 punktów ognia. Dodatkowy bloczek „zombie w fali” umieszczony po ustawieniu fal zmienia samą liczbę zombie na 1, 3 lub 5. 

Przeżyj 60 sekund od początku odliczania. Nie ma wymogu pokonania zombie. Pierwsza fala rusza po 5 sekundach. Odstęp między falami to 60 sekund podzielone przez liczbę fal. Słychać szelest przy budowaniu, pomruk przy ataku i syk przy trafieniu. Czerwone iskry oznaczają utratę 1 punktu ognia. Przy zerze znika dodatkowa odporność, ale nadal można wygrać.
Aby przerwać walkę, wpisz stoplas. Po zmianie kodu ponownie zbuduj las.

Po każdej aktualizacji użyj nowego projektu i jeszcze raz dodaj rozszerzenie z linku. Starsze projekty mogą przechowywać poprzednią wersję.
