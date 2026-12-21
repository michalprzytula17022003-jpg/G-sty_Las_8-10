# Gęsty Las | 8-10 lat

Rozszerzenie dla Minecraft Education i MakeCode w wersji 1.4.1.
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

1. Zbuduj obóz i poczekaj na sygnał.
2. Dodaj obronę i sprawdź licznik zombie.
3. Uruchom pokaz po wygranej.

<details>
<summary>Pełne rozwiązanie dla prowadzącego</summary>

```typescript
player.onChat("las", function () {
    ognisko.las()
    ognisko.noc()
})
player.onChat("graj", function () {
    ognisko.ogien(9)
    ognisko.bron(12)
    if (ognisko.wygrana()) {
        ognisko.komunikat("BRAWO!")
        ognisko.pokaz()
    } else {
        ognisko.komunikat("SPRÓBUJ ZNOWU")
    }
    ognisko.koniec()
})
```

</details>

## Rozgrywka

Wpisz na czacie las. Poczekaj na sygnał, weź miecz i wpisz graj. Walcz lewym przyciskiem. Cel wynosi 12 z 16 zombie w 40 s. Ognisko ma 9 punktów. Trzeba też przeżyć do końca i zachować co najmniej 1 punkt ogniska.
Aby przerwać walkę, wpisz stoplas. Po zmianie kodu ponownie zbuduj las.

Po każdej aktualizacji użyj nowego projektu i jeszcze raz dodaj rozszerzenie z linku. Starsze projekty mogą przechowywać poprzednią wersję.
