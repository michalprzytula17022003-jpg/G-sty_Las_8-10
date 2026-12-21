# Gęsty Las | 8-10 lat

Rozszerzenie dla Minecraft Education i MakeCode w wersji 1.5.0.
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
2. Dodaj obronę. Rozwiń listę liczby zombie i wybierz **średnio**. Cel zmieni się automatycznie po zmianie poziomu.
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
    ognisko.zombie(IleZombie.Srednio)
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

Wpisz na czacie las. Poczekaj na sygnał, weź miecz i wpisz graj. Walcz lewym przyciskiem. Runda trwa 40 s. Pokonaj 7 z 10 zombie na poziomie mało, 12 z 16 na średnio lub 15 z 20 na dużo. Ognisko ma 9 punktów. Trzeba też przeżyć do końca i zachować co najmniej 1 punkt ogniska.
Aby przerwać walkę, wpisz stoplas. Po zmianie kodu ponownie zbuduj las.

Po każdej aktualizacji użyj nowego projektu i jeszcze raz dodaj rozszerzenie z linku. Starsze projekty mogą przechowywać poprzednią wersję.
