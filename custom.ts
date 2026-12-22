// Gęsty Las | 1.8.0 | Minecraft Education
enum IleZombie {
    //% block="mało (1)"
    Malo = 0,
    //% block="średnio (3)"
    Srednio = 1,
    //% block="dużo (5)"
    Duzo = 2
}

enum TempoZombie {
    //% block="wolne"
    Wolne = 0,
    //% block="zwykłe"
    Zwykle = 1
}

enum KoloryNamiotow {
    //% block="czerwony i niebieski"
    CzerwonyNiebieski = 0,
    //% block="żółty i zielony"
    ZoltyZielony = 1,
    //% block="fioletowy i pomarańczowy"
    FioletowyPomaranczowy = 2
}

//% color="#C2185B" weight=99 icon="\uf1bb" block="Gęsty Las"
namespace ognisko {
    const ogienStarszych = 9
    const ogienMlodszych = 12
    let ileFal = 4
    let naFale = 3
    let spadlyDiamenty = false
    const przeciwnik = "NocnyLas"
    let srodek = player.position()
    let gotowe = false
    let zajete = false
    let runda = false
    let zginal = false
    let przerwij = false
    let energia = 0
    let sprawdzono = false

    function xyz(x = 0, y = 0, z = 0) {
        return (srodek.getValue(Axis.X) + x) + " " + (srodek.getValue(Axis.Y) + y) + " " + (srodek.getValue(Axis.Z) + z)
    }
    function bryla(x = 0, y = 0, z = 0, a = 0, b = 0, c = 0, material = "air") {
        player.execute("fill " + xyz(x, y, z) + " " + xyz(a, b, c) + " " + material)
    }
    function klocek(x = 0, y = 0, z = 0, material = "air") {
        player.execute("setblock " + xyz(x, y, z) + " " + material)
    }
    function zegar() {
        return gameplay.timeQuery(TimeQuery.GameTime)
    }
    function doChwili(t = 0) {
        while (zegar() < t) loops.pause(50)
    }
    function napis(tytul = "", opis = "") {
        gameplay.title(mobs.target(LOCAL_PLAYER), tytul, opis)
    }
    function dzwiek(nazwa = "note.pling") {
        player.execute("playsound " + nazwa + " @s")
    }

    function odglos(nazwa: string, glosnosc: number, ton: number) {
        player.execute("playsound " + nazwa + " @s " + xyz(0.5, 1, 0.5) + " " + glosnosc + " " + ton)
    }
    // Domyślnie wystarczają dźwięki z Minecraft Education.
    // Opcjonalny pakiet ma własną, minutową ścieżkę bez podmiany dźwięków gry.
    const wiatr = "block.dry_grass.ambient.attached"
    const owady = "block.firefly_bush.ambient"
    const flet = "note.flute"
    const nagranie = "gestylas.noc"
    let zPaczka = false

    player.onChat("sowy", function () {
        if (zajete || runda) return
        zPaczka = !zPaczka
        if (zPaczka) napis("Sowy", "Potrzebny pakiet Gęsty Las – Noc")
        else napis("Noc", "Dźwięki z gry")
    })

    function lasGra(co: string, strona: number, sila: number, ton: number) {
        const miejsce = xyz(0.5 + strona * 4, 3, 0.5 + strona * 2)
        player.execute("playsound " + co + " @s " + miejsce + " " + sila + " " + ton)
    }

    function poczatekNocy(latwy: boolean) {
        if (zPaczka) {
            odglos(nagranie, latwy ? 0.7 : 0.85, 1)
        } else {
            lasGra(wiatr, 1, latwy ? 0.27 : 0.34, 0.9)
            lasGra(owady, -1, 0.26, 0.94)
        }
    }

    function koniecNocy() {
        if (zPaczka) {
            player.execute("stopsound @s " + nagranie)
        } else {
            player.execute("stopsound @s " + wiatr)
            player.execute("stopsound @s " + owady)
            player.execute("stopsound @s " + flet)
        }
    }

    function doBazy() {
        player.execute("tp @s " + xyz(0, 0, -2) + " facing " + xyz(0, 1, 8))
    }
    function przygotuj() {
        player.execute("difficulty peaceful")
        player.execute("gamerule dofiretick false")
        player.execute("weather clear")
        player.execute("time set midnight")
        player.execute("spawnpoint @s " + xyz(0, 0, -2))
    }
    function usunZombie() {
        player.execute("kill @e[type=zombie,name=" + przeciwnik + "]")
    }
    function koniecGry() {
        runda = false
        gameplay.setGameMode(CREATIVE, mobs.target(LOCAL_PLAYER))
        player.execute("effect @s blindness 0")
        player.execute("effect @s resistance 0")
        player.execute("effect @s strength 0")
        player.execute("effect @s regeneration 0")
        usunZombie()
        player.execute("difficulty peaceful")
        player.execute("gamerule domobloot true")
        player.execute("gamerule domobspawning true")
        player.execute("gamerule doimmediaterespawn false")
        player.execute("time set day")
        if (gotowe) {
            klocek(0, -2, 0, "stone")
            for (let k = -1; k <= 1; k += 2) {
                klocek(10 * k, -1, 0, "dirt")
                klocek(0, -1, 10 * k, "dirt")
            }
            doBazy()
        }
    }
    function drzewo(x = 0, z = 0, h = 8) {
        bryla(x - 2, h - 4, z - 2, x + 2, h - 2, z + 2, "spruce_leaves")
        bryla(x - 1, h - 1, z - 1, x + 1, h, z + 1, "spruce_leaves")
        bryla(x, 0, z, x, h, z, "spruce_log")
        klocek(x, h + 1, z, "spruce_leaves")
    }
    function namiot(x = 0, kolor = "red_wool") {
        for (let i = 0; i < 3; i++) {
            bryla(x - 2 + i, i, -6, x - 2 + i, i, -4, kolor)
            if (i < 2) bryla(x + 2 - i, i, -6, x + 2 - i, i, -4, kolor)
        }
        bryla(x - 1, 0, -6, x + 1, 1, -6, kolor)
        klocek(x, 0, -6, "glowstone")
    }

    // W stanie "candles" liczą się tylko świece oprócz pierwszej.
    function swiece(x: number, z: number, ile: number, naPniu: boolean) {
        let y = 0
        if (naPniu) {
            klocek(x, 0, z, "spruce_log")
            y = 1
        }
        klocek(x, y, z, "minecraft:candle [\"candles\"=" + (ile - 1) + ",\"lit\"=true]")
    }

    function swietlik(x: number, z: number) {
        const y = randint(9, 21) / 10
        player.execute("particle minecraft:firefly_particle " + xyz(x + 0.5, y, z + 0.5))
    }

    function gniazdo(x: number, z: number) {
        const krzew = "minecraft:firefly_bush"
        klocek(x, 0, z, krzew)
        klocek(x + (x < 0 ? -1 : 1), 0, z, krzew)
        klocek(x, 0, z + (z < 0 ? -1 : 1), krzew)
        swietlik(x, z)
    }

    function swiatlaLasu() {
        // Trzy bloki szerokości każdej ścieżki pozostają wolne.
        for (let bok = -1; bok <= 1; bok += 2) {
            swiece(2 * bok, 3, 2, false)
            swiece(7 * bok, -2, 3, true)
            swiece(2 * bok, 8, 2, true)
            swiece(12 * bok, 3, 3, false)
            swiece(7 * bok, -13, 4, false)
            gniazdo(5 * bok, 6)
            gniazdo(3 * bok, 12)
            gniazdo(12 * bok, -3)
            gniazdo(3 * bok, -12)
        }
    }

    function gestyLas() {
        // Cztery geste sektory, miedzy nimi wolne szlaki dla zombie.
        for (let a = -1; a <= 1; a += 2) {
            for (let b = -1; b <= 1; b += 2) {
                odglos("dig.grass", 0.7, 1 + a * 0.12)
                for (let x = 5; x <= 17; x += 4) {
                    for (let z = 5; z <= 17; z += 4) {
                        if (x == 5 && z == 5) continue
                        drzewo(a * x, b * z, randint(8, 11))
                    }
                }
                odglos("dig.wood", 0.5, 1 + b * 0.14)
                drzewo(3 * a, 17 * b, 9)
                drzewo(17 * a, 3 * b, 10)
                bryla(7 * a, 0, 7 * b, 12 * a, 1, 12 * b, "spruce_leaves")
                bryla(9 * a, 0, 9 * b, 9 * a, 2, 9 * b, "spruce_log")
                // Lampy na skraju polany.
                klocek(4 * a, 0, 3 * b, "spruce_fence")
                klocek(4 * a, 1, 3 * b, "lantern")
            }
            drzewo(0, a * 16, 10)
            drzewo(a * 16, 0, 11)
            bryla(-19, 0, 19 * a, 19, 1, 19 * a, "spruce_fence")
            bryla(19 * a, 0, -19, 19 * a, 1, 19, "spruce_fence")
        }
    }
    function budujLas() {
        if (zajete) return
        zajete = true
        if (!gotowe) srodek = player.position()
        gotowe = false
        gameplay.setGameMode(CREATIVE, mobs.target(LOCAL_PLAYER))
        napis("Rośnie las...", "Poczekaj na sygnał")
        przygotuj()
        usunZombie()
        // 41 x 18 x 41 = 30 258.
        bryla(-20, 0, -20, 20, 17, 20, "air")
        bryla(-20, -1, -20, 20, -1, 20, "grass_block")
        // Przesun gracza przed postawieniem oslonietego ogniska.
        doBazy()
        player.execute("time set day")
        gestyLas()
        bryla(-1, -1, -13, 1, -1, 13, "dirt")
        bryla(-13, -1, -1, 13, -1, 1, "dirt")
        bryla(-3, -1, -3, 3, -1, 3, "spruce_planks")
        bryla(-2, -1, -2, 2, -1, 2, "stone_bricks")
        for (let i = -1; i <= 1; i += 2) {
            klocek(0, -1, 3 * i, "glowstone")
            klocek(3 * i, -1, 0, "glowstone")
        }
        namiot(-5, "red_wool")
        namiot(5, "blue_wool")
        swiatlaLasu()
        klocek(0, -2, 0, "stone")
        klocek(0, -1, 0, "campfire")
        klocek(0, 0, 0, "glass")
        doBazy()
        odglos("fire.ignite", 0.75, 1)
        gotowe = true
        napis("Obóz gotowy!", "Użyj miecza lub wpisz graj")
        dzwiek("note.pling")
        zajete = false
    }
    function odlicz(poczatek: number) {
        player.execute("title @s times 0 16 3")
        for (let i = 3; i > 0; i--) {
            if (przerwij || zginal) return
            napis("" + i, "Przetrwaj minutę!  " + ileFal + " × " + naFale + " zombie")
            dzwiek("note.pling")
            const doKiedy = poczatek + (4 - i) * 20
            while (!zginal && !przerwij && zegar() < doKiedy) loops.pause(50)
        }
    }
    function atak(nr = 0, ile = 1, latwy = false) {
        let x = [0, 10, 0, -10]
        let z = [10, 0, -10, 0]
        const kierunek = nr % 4
        let opis = "Z kilku stron!"
        if (ile == 1) opis = "Szukaj światła na ścieżce"
        napis("FALA " + (nr + 1) + "/" + ileFal, opis)
        odglos("mob.zombie.say", 0.9, 0.85 + (nr % 3) * 0.12)
        for (let j = 0; j < 4; j++) klocek(x[j], -1, z[j], "dirt")
        for (let i = 0; i < ile; i++) {
            const k = (kierunek + i) % 4
            klocek(x[k], -1, z[k], "glowstone")
            player.execute("particle minecraft:totem_particle " + xyz(x[k], 1, z[k]))
            // Piąty i szósty zombie idą tą samą ścieżką dwa bloki dalej.
            const sx = i < 4 ? x[k] : x[k] * 12 / 10
            const sz = i < 4 ? z[k] : z[k] * 12 / 10
            player.execute("summon zombie " + przeciwnik + " " + xyz(sx, 0, sz))
        }
        if (!szybko) player.execute("effect @e[type=zombie,name=" + przeciwnik + "] slowness 65 0 true")
    }
    // Jeden test na sekunde. Nawet przy kilku zombie ognisko traci tylko 1 punkt.
    // Ukryty blok pod ogniskiem przekazuje wynik polecenia do MakeCode.
    function wykryjPrzyOgniu(filtr = "") {
        const x = srodek.getValue(Axis.X) + 0.5
        const y = srodek.getValue(Axis.Y)
        const z = srodek.getValue(Axis.Z) + 0.5
        const cel = "@e[" + filtr + ",x=" + x + ",y=" + y + ",z=" + z + ",r=3.5,c=1]"
        const flaga = xyz(0, -2, 0)
        const ustaw = "setblock " + flaga + " gold_block"
        // Skladnia przyjeta przez Minecraft Education na komputerze ucznia.
        player.execute("execute " + cel + " " + xyz(0, 0, 0) + " " + ustaw)
        loops.pause(100)
        const trafienie = blocks.testForBlock(GOLD_BLOCK, positions.add(srodek, pos(0, -2, 0)))
        if (trafienie) klocek(0, -2, 0, "stone")
        return trafienie
    }
    // Po teleportacji gracz stoi 2 bloki od ognia. Sprawdz skladnie raz na projekt.
    function testCzujnika() {
        if (sprawdzono) return true
        const ja = "type=player,name=\"" + player.name() + "\""
        klocek(0, -2, 0, "stone")
        loops.pause(200)
        sprawdzono = wykryjPrzyOgniu(ja)
        return sprawdzono
    }
    function bliskoOgnia() {
        return wykryjPrzyOgniu("type=zombie,name=" + przeciwnik)
    }
    function pilnujPolany() {
        const p = player.position()
        const x = p.getValue(Axis.X) - srodek.getValue(Axis.X)
        const z = p.getValue(Axis.Z) - srodek.getValue(Axis.Z)
        if (x * x + z * z > 25) {
            doBazy()
            napis("Broń obozu!", "Zostań blisko ognia")
        }
    }
    function uderzenie() {
        // Czerwony rozprysk i pojedyncza iskra z dymem, bez stawiania lawy.
        odglos("note.bass", 0.9, 0.62)
        odglos("random.fizz", 0.5, 1.25)
        player.execute("particle minecraft:lava_particle " + xyz(0.5, 1.12, 0.5))
        for (let i = 0; i < 8; i++) {
            const kat = i * Math.PI / 4
            const x = 0.5 + Math.round(9 * Math.sin(kat)) / 10
            const z = 0.5 + Math.round(9 * Math.cos(kat)) / 10
            player.execute("particle minecraft:redstone_torch_dust_particle " + xyz(x, 1.35 - (i % 2) * 0.65, z))
        }
        if (energia == 0) {
            klocek(0, -1, 0, "coal_block")
            player.execute("effect @s resistance 0")
            napis("Ogień zgasł!", "Bez osłony. Walcz dalej!")
        }
    }

    function obrona(latwy = false) {
        energia = moc
        let mrok = 3
        if (latwy) {
            energia = ogienMlodszych
            mrok = 2
        }
        player.execute("gamerule domobspawning false")
        player.execute("gamerule domobloot false")
        player.execute("gamerule doimmediaterespawn true")
        player.execute("difficulty easy")
        if (latwy) {
            player.execute("effect @s strength 65 1 true")
            player.execute("effect @s resistance 65 2 true")
        } else {
            player.execute("effect @s strength 65 0 true")
            player.execute("effect @s resistance 65 0 true")
        }
        zginal = false
        gameplay.setGameMode(ADVENTURE, mobs.target(LOCAL_PLAYER))
        // Pierwsze trzy sekundy minuty to odliczanie. Pierwsza fala w 5. sekundzie od startu zegara.
        const poczatek = zegar()
        const koniec = poczatek + 60 * 20
        const odstep = 60 / ileFal
        runda = true
        poczatekNocy(latwy)
        odlicz(poczatek)
        let wyslano = 0
        let nastepna = 5
        let ostrzezono = false
        let momentMroku = 61
        // Wszystkie terminy liczymy w tickach od początku tej rundy.
        let podmuch = 150
        let cykanie = 120
        let sowa = latwy ? 200 : 165
        let odpowiedz = -1
        let strona = -1
        let kierunekWiatru = -1
        let ostatnia = -1
        while (!zginal && !przerwij) {
            const teraz = zegar()
            if (teraz >= koniec) break
            if (!zPaczka) {
                const czas = teraz - poczatek
                if (czas >= podmuch) {
                    lasGra(wiatr, kierunekWiatru, latwy ? 0.27 : 0.34, kierunekWiatru == 1 ? 0.94 : 0.82)
                    kierunekWiatru = -kierunekWiatru
                    podmuch = czas + 150
                }
                if (czas >= cykanie) {
                    lasGra(owady, -kierunekWiatru, 0.24, kierunekWiatru == 1 ? 0.97 : 1.04)
                    cykanie = czas + 120
                }
                // Para pohukiwań. Nie zagłuszaj pomruku ani ostrzeżenia o fali.
                const doAtaku = nastepna * 20 - czas
                if (czas >= sowa && czas < 1160 && (momentMroku == 61 || czas >= (momentMroku - 1) * 20) && (wyslano >= ileFal || doAtaku > 70)) {
                    lasGra(flet, strona, latwy ? 0.33 : 0.39, strona == 1 ? 0.62 : 0.57)
                    odpowiedz = czas + 15
                    sowa = czas + (latwy ? 395 : 300)
                }
                if (odpowiedz >= 0 && czas >= odpowiedz) {
                    if (czas - odpowiedz < 8) lasGra(flet, strona, 0.29, strona == 1 ? 0.52 : 0.49)
                    odpowiedz = -1
                    strona = -strona
                }
            }
            const s = Math.floor((teraz - poczatek) / 20)
            if (s != ostatnia) {
                ostatnia = s
                pilnujPolany()
                // Krzewy świecą w cieniu. Na oświetlonej polanie dodajemy pojedyncze świetliki.
                const bok = s % 2 == 0 ? 1 : -1
                swietlik(bok * randint(2, 4), randint(4, 6))
                if (s % 3 == 0) swietlik(-bok * randint(3, 5), -2)
                if (wyslano < ileFal && !ostrzezono && s >= nastepna - 2 && s < nastepna) {
                    ostrzezono = true
                    odglos("note.bass", 0.8, 0.84)
                }
                if (wyslano < ileFal && s >= nastepna) {
                    atak(wyslano, naFale, latwy)
                    wyslano += 1
                    momentMroku = s + 2
                    nastepna = 5 + wyslano * odstep
                    ostrzezono = false
                }
                if (s >= momentMroku) {
                    player.execute("effect @s blindness " + mrok + " 0 true")
                    momentMroku = 61
                }
                let ogien = "§6Ogień: " + energia
                if (wyslano > 0 && energia > 0 && bliskoOgnia()) {
                    energia -= 1
                    ogien = "§cOgień -1!  " + energia
                    uderzenie()
                }
                if (energia == 0) ogien = "§cBez osłony"
                let zapowiedz = ""
                if (wyslano < ileFal) zapowiedz = "  §eAtak za " + (nastepna - s) + " s"
                player.execute("title @s actionbar " + ogien + "  §fFala " + wyslano + "/" + ileFal + zapowiedz + "  §b" + (60 - s) + " s")
            }
            loops.pause(50)
        }
        runda = false
        koniecNocy()
        return !zginal && !przerwij
    }
    function wybuch(gwiazda = false) {
        player.execute("summon fireworks_rocket " + xyz(0, 1, 7))
        dzwiek("firework.launch")
        loops.pause(600)
        dzwiek("firework.large_blast")
        for (let i = 0; i < 20; i++) {
            const kat = i * Math.PI / 10
            let r = 4
            if (gwiazda && i % 4 != 0) r = 2
            const x = Math.round(10 * r * Math.sin(kat)) / 10
            const y = 8 + Math.round(10 * r * Math.cos(kat)) / 10
            let efekt = "minecraft:heart_particle"
            if (gwiazda) efekt = "minecraft:totem_particle"
            player.execute("particle " + efekt + " " + xyz(x, y, 10))
        }
        loops.pause(500)
    }
    function nagroda() {
        player.execute("tp @s " + xyz(0, 0, -2) + " facing " + xyz(0, 7, 10))
        wybuch(false)
        wybuch(true)
    }
    function deszczDiamentow(ile: number) {
        if (!poRundzie || !wynik || spadlyDiamenty) return
        spadlyDiamenty = true
        const rundy = Math.max(1, Math.min(5, Math.floor(ile)))
        const dx = [-2, 2, 0, -2, 2]
        const dz = [-1, -1, -2, -3, -3]
        for (let i = 0; i < dx.length; i++) {
            klocek(dx[i], 7, dz[i], "dropper")
            player.execute("replaceitem block " + xyz(dx[i], 7, dz[i]) + " slot.container 0 diamond " + rundy)
        }
        player.execute("tp @s " + xyz(0, 0, -2) + " facing " + xyz(0, 3, 5))
        for (let j = 0; j < rundy; j++) {
            for (let i = 0; i < dx.length; i++) klocek(dx[i], 8, dz[i], "redstone_block")
            doChwili(zegar() + 6)
            for (let i = 0; i < dx.length; i++) klocek(dx[i], 8, dz[i], "air")
            doChwili(zegar() + 6)
        }
        for (let i = 0; i < dx.length; i++) klocek(dx[i], 7, dz[i], "air")
    }

    player.onChat("stoplas", function () {
        if (zajete) {
            przerwij = true
        } else {
            koniecGry()
            player.execute("title @s reset")
        }
    })
    player.onDied(function () {
        if (runda) zginal = true
    })

    let szybko = true
    let moc = ogienStarszych
    let wynik = false
    let poRundzie = false
    let bylPokaz = false

    function rozegraj(latwy: boolean) {
        if (zajete) return
        poRundzie = false
        wynik = false
        bylPokaz = false
        spadlyDiamenty = false
        if (!gotowe) {
            napis("Najpierw las!", "Użyj kilofa lub wpisz las")
            return
        }
        zajete = true
        przerwij = false
        energia = 0
        przygotuj()
        klocek(0, -1, 0, "campfire")
        doBazy()
        if (!testCzujnika()) {
            koniecGry()
            napis("Błąd czujnika", "Otwórz czat (T)")
            zajete = false
            return
        }
        if (!przerwij) wynik = obrona(latwy)
        gameplay.setGameMode(CREATIVE, mobs.target(LOCAL_PLAYER))
        player.execute("effect @s blindness 0")
        usunZombie()
        player.execute("difficulty peaceful")
        if (przerwij) {
            koniecGry()
            napis("STOP", "Runda przerwana")
            zajete = false
            return
        }
        poRundzie = true
        player.execute("title @s times 0 36 4")
        player.execute("title @s actionbar Ogień: " + energia)
        if (wynik) odglos("random.levelup", 0.8, 1.1)
    }
    function pokazWynik(tekst: string) {
        if (!poRundzie) return
        let opis = "Zombie Cię pokonały"
        if (wynik) {
            opis = "Minuta za Tobą! Ogień przetrwał."
            if (energia == 0) opis = "Minuta za Tobą, nawet bez osłony!"
        }
        napis(tekst, opis)
        doChwili(zegar() + 40)
    }
    function pokazNagrode() {
        if (poRundzie && wynik && !bylPokaz) {
            bylPokaz = true
            player.execute("time set midnight")
            nagroda()
        }
    }
    function sprzataj() {
        if (!poRundzie) return
        poRundzie = false
        koniecGry()
        player.execute("title @s reset")
        if (zginal) uzupelnijSprzet()
        player.execute("title @s actionbar Użyj miecza lub wpisz graj")
        zajete = false
    }

    let blokada = false

    //% block="Start" weight=100
    export function start(handler: () => void) {
        handler()
    }
    //% block="Daj sprzęt" weight=99
    export function sprzet() {
        uzupelnijSprzet()
        dzwiek("note.pling")
        napis("Sprawdź sprzęt", "E • Kilof i miecz")
    }
    function uzupelnijSprzet() {
        const ktoGra = "@e[type=player,name=\"" + player.name() + "\",hasitem={item="
        player.execute("give " + ktoGra + "iron_pickaxe,quantity=0}] iron_pickaxe 1")
        player.execute("give " + ktoGra + "diamond_sword,quantity=0}] diamond_sword 1")
    }

    // Ta sama blokada chroni przed ponownym startem z czatu i z przedmiotu.
    function wykonaj(handler: () => void) {
        if (blokada || zajete) return
        blokada = true
        handler()
        // W razie pominięcia bloku końca gry zwolnij blokadę po rundzie.
        if (poRundzie) sprzataj()
        blokada = false
    }

    //% block="Gdy użyję kilofa" weight=95
    export function kilof(handler: () => void) {
        player.onItemInteracted(IRON_PICKAXE, function () {
            wykonaj(handler)
        })
        player.onChat("las", function () {
            wykonaj(handler)
        })
    }

    //% block="zbuduj las" weight=90
    export function las() {
        if (zajete) return
        if (!blokada) uzupelnijSprzet()
        budujLas()
    }
    //% block="kolory namiotów $kolory" weight=89
    //% kolory.defl=KoloryNamiotow.CzerwonyNiebieski
    export function namioty(kolory: KoloryNamiotow) {
        if (!gotowe || zajete) return
        if (kolory == KoloryNamiotow.ZoltyZielony) {
            namiot(-5, "yellow_wool")
            namiot(5, "lime_wool")
        } else if (kolory == KoloryNamiotow.FioletowyPomaranczowy) {
            namiot(-5, "purple_wool")
            namiot(5, "orange_wool")
        } else {
            namiot(-5, "red_wool")
            namiot(5, "blue_wool")
        }
    }
    //% block="ustaw noc" weight=85
    export function noc() {
        if (zajete) return
        if (gotowe) player.execute("time set midnight")
        else napis("Dodaj las", "Wstaw zbuduj las nad ustaw noc")
    }

    //% block="Gdy użyję miecza" weight=80
    export function miecz(handler: () => void) {
        player.onItemInteracted(DIAMOND_SWORD, function () {
            wykonaj(handler)
        })
        player.onChat("graj", function () {
            wykonaj(handler)
        })
    }

    //% block="ustaw ogień na $ile" weight=79
    //% ile.defl=9 ile.min=1 ile.max=30
    export function ogien(ile: number) {
        if (!zajete) moc = Math.max(1, Math.min(30, Math.floor(ile)))
    }
    //% block="fale $ile zombie w fali $ilu" weight=78
    //% ile.min=1 ile.max=6 ile.defl=4 ilu.min=1 ilu.max=6 ilu.defl=3
    export function fale(ile: number, ilu: number) {
        if (zajete) return
        ileFal = Math.max(1, Math.min(6, Math.floor(ile)))
        naFale = Math.max(1, Math.min(6, Math.floor(ilu)))
    }
    //% block="zombie w fali $ile" weight=77
    //% ile.defl=IleZombie.Srednio
    export function zombie(ile: IleZombie) {
        if (!zajete) naFale = 1 + 2 * ile
    }
    //% block="tempo zombie $jak" weight=76
    //% jak.defl=TempoZombie.Zwykle
    export function tempo(jak: TempoZombie) {
        if (!zajete) szybko = jak == TempoZombie.Zwykle
    }
    //% block="Graj przez 60 sekund" weight=75
    export function graj() {
        rozegraj(false)
    }

    // Starszy kod JavaScript wywoływał walcz().
    export function walcz() {
        graj()
    }
    //% block="wygrana?" weight=74
    export function wygrana(): boolean {
        return poRundzie && wynik
    }
    //% block="napis $tekst" weight=73
    //% tekst.defl="BRAWO!"
    export function komunikat(tekst: string) {
        pokazWynik(tekst)
    }
    //% block="fajerwerki" weight=70
    export function pokaz() {
        pokazNagrode()
    }
    //% block="deszcz diamentów $ile" weight=68
    //% ile.defl=3 ile.min=1 ile.max=5
    export function diamenty(ile: number) {
        deszczDiamentow(ile)
    }
    //% block="koniec gry" weight=65
    export function koniec() {
        sprzataj()
    }
}
