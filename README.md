# Gęsty Las | 8–10 lat

Minecraft Education • MakeCode • wersja 1.9.1

Obroń obóz przez minutę. Do sterowania służą polecenia czatu. Walcz diamentowym mieczem, używając lewego przycisku myszy.

## Przygotowanie

1. Przygotuj osobny, pusty, płaski świat z włączonymi komendami. Stań na ziemi w trybie kreatywnym. Mapa zastępuje obszar 41 × 41 bloków, ustawia poziom trudności, reguły świata i punkt odrodzenia.
2. W MakeCode wybierz **Nowy projekt → Rozszerzenia** i wklej poniższy adres. Jeśli masz starszą wersję, użyj nowego projektu i nowego kodu startowego.
3. Do zajęć wklej kod startowy do JavaScript i wróć do Bloków. Do sprawdzenia całej gry użyj pełnego rozwiązania w osobnym projekcie.

`https://github.com/michalprzytula17022003-jpg/G-sty_Las_8-10`

## Sterowanie

Po uruchomieniu programu naciśnij **T**, wpisz jedno słowo bez ukośnika i zatwierdź klawiszem **Enter**.

| Polecenie | Co się wydarzy |
| --- | --- |
| `las` | Po misji 1 powstaje obóz i dostajesz diamentowy miecz, jeśli jeszcze go nie masz. Poczekaj na sygnał. |
| `graj` | Po misji 2 rusza odliczanie. Przeżyj 60 sekund. Wpisz ponownie, żeby zagrać na tej samej mapie. |
| `stoplas` | Przerywa rundę i przywraca tryb kreatywny. |

Po ponownym uruchomieniu kodu wpisz `las` jeszcze raz. Zwykłe użycie przedmiotu nie uruchamia gry.

## Kod startowy

Oba zdarzenia są gotowe. W zakładce **Gęsty Las** znajdziesz jeden bloczek **przy poleceniu czatu**. W projekcie używamy go dwa razy, z różnymi słowami. Warunek „jeśli … w przeciwnym razie” jest już w kodzie startowym.

```typescript
ognisko.naCzacie("las", function () {
    ognisko.noc()
})
ognisko.naCzacie("graj", function () {
    ognisko.ogien(9)
    if (ognisko.wygrana()) {
        ognisko.komunikat("BRAWO!")
    } else {
        ognisko.komunikat("SPRÓBUJ ZNOWU")
    }
    ognisko.koniec()
})
```

## Kolory namiotów

W zdarzeniu **przy poleceniu czatu `las`** wstaw **kolory namiotów** przed lub po bloczku **zbuduj las**. Wybierz na próbę **żółty i zielony**. Kliknij **Kompiluj**, wróć do gry i wpisz `las` na czacie. Po budowie zobaczysz oba namioty przed sobą. Samo rozpoczęcie walki zachowuje kolory z ostatniej budowy.

## Trzy misje

1. W poleceniu **las** wstaw „zbuduj las” i „kolory namiotów” nad „ustaw noc”. Uruchom program i wpisz `las`. Sprawdź namioty, świece i świetliki.
2. W poleceniu **graj** wstaw „fale 4 zombie w fali 3”, „tempo zombie zwykłe” i „Graj przez 60 sekund” między „ustaw ogień na 9” a „jeśli”. Uruchom program, wpisz `las`, a po sygnale `graj`. Obie liczby w bloczku fal można ustawiać od 1 do 6.
3. W części „jeśli wygrana?” dopnij „fajerwerki” i „deszcz diamentów 3” pod „BRAWO!”. Zostaw „koniec gry” pod całym warunkiem.

★ Zmień 4 fale po 3 zombie na 6 fal po 2. Łącznie przyjdzie 12 zombie. Kiedy łatwiej obronić obóz?

<details>
<summary>Pełne rozwiązanie dla prowadzącego</summary>

```typescript
ognisko.naCzacie("las", function () {
    ognisko.las()
    ognisko.namioty(KoloryNamiotow.CzerwonyNiebieski)
    ognisko.noc()
})
ognisko.naCzacie("graj", function () {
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

Mapa ma ten sam układ i kolejność budowania jak w grupie 5–7. Przy każdej budowie gra losuje wysokości drzew. Budowanie lasu automatycznie rozstawia 28 zapalonych świec w 10 miejscach i sadzi 8 skupisk po 3 krzewy świetlikowe. Po zmroku wypatruj świetlików wśród drzew. Podczas walki przelatują też nad polaną. Żaden dodatkowy bloczek ani pakiet nie jest potrzebny.

Od początku odliczania działa tryb przygodowy. Dzieci mogą walczyć mieczem, a bloki obozu są chronione. Po wygranej, przegranej lub poleceniu `stoplas` gra przywraca tryb kreatywny.

## Nocne dźwięki

Od odliczania do końca rundy słychać wiatr, nocne owady i pohukiwanie imitowane niskimi dźwiękami fletu. Wszystko uruchamia się automatycznie. Wystarczy samo rozszerzenie. Dźwięki tła milkną po 60 sekundach, śmierci gracza lub komendzie `stoplas`.

Opcjonalnie prowadzący może użyć pliku `Gesty-Las-Noc.mcpack` z materiałów do zajęć. Otwórz go w Minecraft Education i aktywuj „Gęsty Las – Noc” w pakietach zasobów świata. Po uruchomieniu kodu, przed rundą, wpisz raz na czacie `sowy`. Gra odtworzy specjalnie przygotowaną ścieżkę z szumem drzew, świerszczami i syntezowanymi głosami sów. Wpisz `sowy` ponownie, żeby wrócić do zwykłych dźwięków. Po ponownym uruchomieniu kodu znów działa domyślne tło. Bez pakietu pomiń tę komendę.

## Zasady

Przeżyj 60 sekund razem z odliczaniem. Pierwsza fala rusza po 5 s. Pomruk ostrzega o zombie. Syk i czerwone iskry oznaczają stratę punktu ognia. Gdy ogień zgaśnie, tracisz dodatkową odporność. Nadal możesz wygrać bez pokonania żadnego zombie.

Jeśli coś nie działa, otwórz czat klawiszem T i zrób zrzut komunikatu.
