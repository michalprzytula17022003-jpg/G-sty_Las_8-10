// Gęsty Las | 1.5.0 | Minecraft Education
enum IleZombie {
    //% block="mało"
    Malo = 0,
    //% block="średnio"
    Srednio = 1,
    //% block="dużo"
    Duzo = 2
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
    const faleStarszych = [2, 3, 3, 4, 4]
    const faleMlodszych = [1, 2, 2, 3]
    const celStarszych = 12
    const celMlodszych = 4
    const ogienStarszych = 9
    const ogienMlodszych = 12
    const odstep = 8
    let liczebnosc = IleZombie.Srednio
    let spadlyDiamenty = false

    function celDlaFal(latwy: boolean): number {
        if (liczebnosc == IleZombie.Malo) return latwy ? 2 : 7
        if (liczebnosc == IleZombie.Duzo) return latwy ? 6 : 15
        return latwy ? celMlodszych : celStarszych
    }
    const przeciwnik = "NocnyLas"
    let srodek = player.position()
    let gotowe = false
    let zajete = false
    let runda = false
    let zginal = false
    let przerwij = false
    let energia = 0
    let pokonane = 0
    let celWalki = 0
    let koniecWalki = 0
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

    function gestyLas() {
        // Cztery geste sektory, miedzy nimi wolne szlaki dla zombie.
        for (let a = -1; a <= 1; a += 2) {
            for (let b = -1; b <= 1; b += 2) {
                for (let x = 5; x <= 17; x += 4) {
                    for (let z = 5; z <= 17; z += 4) {
                        if (x == 5 && z == 5) continue
                        drzewo(a * x, b * z, randint(8, 11))
                    }
                }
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
        klocek(0, -2, 0, "stone")
        klocek(0, -1, 0, "campfire")
        klocek(0, 0, 0, "glass")
        doBazy()
        gotowe = true
        napis("Obóz gotowy!", "Wpisz graj")
        dzwiek("note.pling")
        zajete = false
    }
    function odlicz() {
        player.execute("title @s times 0 16 3")
        const poczatek = zegar()
        for (let i = 3; i > 0; i--) {
            if (przerwij) return
            napis("" + i, "Broń ognia! Pokonaj zombie: " + celWalki)
            dzwiek("note.pling")
            doChwili(poczatek + (4 - i) * 20)
        }
    }
    function atak(nr = 0, ile = 1, latwy = false) {
        let x = [0, 10, 0, -10]
        let z = [10, 0, -10, 0]
        const kierunek = nr % 4
        let opis = "Z kilku stron!"
        if (ile == 1) opis = "Szukaj światła na ścieżce"
        napis("FALA " + (nr + 1), opis)
        dzwiek("note.pling")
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
        if (latwy && !szybko) player.execute("effect @e[type=zombie,name=" + przeciwnik + "] slowness 9 0 true")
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
    function obrona(latwy = false) {
        let fale = faleStarszych
        energia = moc
        let mrok = 4
        if (latwy) {
            fale = faleMlodszych
            energia = ogienMlodszych
            mrok = 2
        }
        if (liczebnosc == IleZombie.Malo) {
            if (latwy) fale = [1, 1, 1, 2]
            else fale = [1, 2, 2, 2, 3]
        } else if (liczebnosc == IleZombie.Duzo) {
            if (latwy) fale = [2, 3, 3, 4]
            else fale = [2, 3, 4, 5, 6]
        }
        player.execute("gamerule domobspawning false")
        player.execute("gamerule domobloot false")
        player.execute("gamerule doimmediaterespawn true")
        player.execute("difficulty easy")
        if (latwy) {
            player.execute("effect @s strength 48 1 true")
            player.execute("effect @s resistance 48 2 true")
        } else {
            player.execute("effect @s strength 48 0 true")
            player.execute("effect @s resistance 48 0 true")
        }
        zginal = false
        gameplay.setGameMode(SURVIVAL, mobs.target(LOCAL_PLAYER))
        const startT = zegar()
        const czas = fale.length * odstep
        koniecWalki = startT + czas * 20
        runda = true
        let nastepna = 0
        let nastepnyMrok = 2
        let poprzednia = -1
        while (!zginal && !przerwij && energia > 0) {
            const s = Math.floor((zegar() - startT) / 20)
            if (s >= czas) break
            if (s != poprzednia) {
                poprzednia = s
                pilnujPolany()
                if (nastepna < fale.length && s >= nastepna * odstep) {
                    atak(nastepna, fale[nastepna], latwy)
                    nastepna += 1
                }
                if (s >= nastepnyMrok) {
                    player.execute("effect @s blindness " + mrok + " 0 true")
                    nastepnyMrok += odstep
                }
                let alarm = ""
                if (bliskoOgnia()) {
                    energia -= 1
                    alarm = "§cATAK!  "
                    dzwiek("note.bass")
                }
                let licznik = "§fZombie: " + pokonane + "/" + celWalki
                if (pokonane >= celWalki) licznik = "§aCel osiągnięty!"
                player.execute("title @s actionbar " + alarm + "§6Ogień: " + energia + "  " + licznik + "  §fFala " + nastepna + "/" + fale.length + "  " + (czas - s) + " s")
            }
            loops.pause(100)
        }
        runda = false
        return !zginal && !przerwij && energia > 0 && pokonane >= celWalki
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
    // W rundzie naturalny spawn jest wylaczony. Nie licz sprzatania po grze.
    mobs.onMobKilled(mobs.monster(MonsterMob.Zombie), function () {
        if (runda && !zginal && !przerwij && zegar() < koniecWalki) {
            pokonane += 1
        }
    })
    player.onDied(function () {
        if (runda) zginal = true
    })

    let szybko = false
    let moc = ogienStarszych
    let wynik = false
    let poRundzie = false
    let bylPokaz = false

    function rozegraj(latwy: boolean, cel: number) {
        if (zajete) return
        poRundzie = false
        wynik = false
        bylPokaz = false
        spadlyDiamenty = false
        if (!gotowe) {
            napis("Najpierw las!", "Wpisz las")
            return
        }
        zajete = true
        przerwij = false
        pokonane = 0
        energia = 0
        celWalki = cel
        przygotuj()
        klocek(0, -1, 0, "campfire")
        doBazy()
        if (!testCzujnika()) {
            koniecGry()
            napis("Błąd czujnika", "Otwórz czat (T)")
            zajete = false
            return
        }
        odlicz()
        doBazy()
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
        player.execute("title @s actionbar Ogień: " + energia + "   Zombie: " + pokonane + "/" + celWalki)
        if (!wynik && energia <= 0) klocek(0, -1, 0, "coal_block")
    }
    function pokazWynik(tekst: string) {
        if (!poRundzie) return
        let opis = "Pokonane zombie: " + pokonane + "/" + celWalki
        if (wynik) opis = "Ognisko przetrwało noc!"
        else if (zginal) opis = "Zombie Cię pokonały"
        else if (energia <= 0) opis = "Ognisko zgasło"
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
        player.execute("title @s actionbar Wpisz graj")
        zajete = false
    }

    //% block="zbuduj las" weight=100
    export function las() {
        if (zajete) return
        const ktoGra = "@e[type=player,name=\"" + player.name() + "\",hasitem={item="
        player.execute("give " + ktoGra + "diamond_sword,quantity=0}] diamond_sword 1")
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
    //% block="ustaw noc" weight=95
    export function noc() {
        if (zajete) return
        if (gotowe) player.execute("time set midnight")
        else napis("Dodaj las", "Wstaw zbuduj las nad ustaw noc")
    }
    //% block="ustaw ogień na $ile" weight=90
    //% ile.defl=9 ile.min=1 ile.max=30
    export function ogien(ile: number) {
        if (!zajete) moc = Math.max(1, Math.min(30, Math.floor(ile)))
    }
    //% block="liczba zombie $ile" weight=87
    //% ile.defl=IleZombie.Srednio
    export function zombie(ile: IleZombie) {
        if (!zajete) liczebnosc = ile
    }
    //% block="broń obozu" weight=85
    export function walcz() {
        rozegraj(false, celDlaFal(false))
    }
    //% block="wygrana?" weight=80
    export function wygrana(): boolean {
        return poRundzie && wynik
    }
    //% block="napis $tekst" weight=75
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

