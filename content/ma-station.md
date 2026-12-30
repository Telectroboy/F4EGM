---
title: "Ma station F4EGM"
description: "Du premier contact en CW aux essais de réception de QO-100, un tour des postes et des antennes que j’utilise à la maison et en mobile."
hideMeta: true
showToc: true
showPostNavLinks: false
disableShare: true
hiddenInRss: true
---
À dix ans, j’ai fabriqué mon premier manipulateur avec du bois et un ressort de cassette Polaroid. Avec une pile de 4,5 V et deux ampoules, mon frère et moi échangions des messages sous la porte. Plus tard, sous l’indicatif F0EGM puis F4EGM, j’ai gardé le goût des montages maison. Merci à F4EPR pour mon premier QSO HF et mon premier contact en CW !

## Au QTH et en mobile

Je trafique surtout en mobile. À l’été 2026, j’ai emmené le **Yaesu FTX-1 Optima** au camping pour le tester sur le terrain.

*Cliquez sur une photo pour l’agrandir et parcourir la galerie.*

{{< station "portable" >}}

| Matériel | Usage et essais |
|---|---|
| Yaesu FTX-1 Optima | Station portable, [pilotage avec Hamlib et DigiPi](/posts/logiciels/hamlibdigipi/) |
| QRP Labs QMX+ et ATU-100 | Trafic à faible puissance et balise WSPR |
| TYT UV390 GPS | DMR, APRS et [essais de double veille sous OpenGD77](/posts/logiciels/opengd77-dual-watch-v81-uv390-gps/) |
| AnyTone D578 UV II Pro | Deuxième mobile D578, sans réception APRS sur mon exemplaire |
| AnyTone AT-D578UV Plus | [Remise en état de l’étage de puissance VHF](/posts/electronique/d578/) |
| Hongkaide DM9100 | [Diagnostic et réparation à l’atelier](/posts/electronique/dm9100/) |

J’ai revendu le Yaesu FT-991, l’Icom 746 et le TYT MD-9600. Les articles qui les mentionnent retracent ces essais.

## Sur le banc de réparation

### Hongkaide DM9100

Le [DM9100](/posts/electronique/dm9100/) a retrouvé sa place sur le bureau. J’ai regroupé mes notes techniques dans une [base de connaissances sur GitHub](https://github.com/Telectroboy/HongKaide-DM9100-Knowledge-Database).

{{< station "dm9100" >}}

### AnyTone AT-D578UV Plus

À son arrivée, le poste n’émettait plus correctement en VHF. J’ai remplacé le transistor de puissance NXP AFT05MP075N. Voici les détails de [la réparation du D578UV Plus](/posts/electronique/d578/) et la mesure après remontage.

{{< station "d578" >}}

## Les antennes

### Deux EFHW pour la HF

Mon EFHW principale utilise 40,3 m de fil de 2,5 mm², un transformateur 49:1 sur FT240-43, un contrepoids de 4 m et un [choke 1:1](/posts/antennes/balun-choke-mode-commun/). Avec le QMX+, j’utilise une seconde EFHW de 20 m de fil. J’ai descendu le choke de 2 m pour que la partie supérieure du coaxial serve de contrepoids.

{{< station "efhw" >}}

### Une pièce imprimée pour l’ATAS-120

Sur mon **ATAS-120** d’occasion, l’écrou RA0639300 était cassé et collé à la cyanoacrylate. J’ai redessiné la pièce, puis je l’ai imprimée en couches de 0,08 mm avant de la tarauder en M6. Après remontage, le moteur consommait environ 250 mA.

{{< station "atas" >}}

### VHF et UHF

Pour la VHF et l’UHF, j’ai une X510N au QTH, des Diamond SG7900 et SG770 en mobile et une [Flower Pot de conception VK2ZOI](/posts/antennes/dualbandvk2zoi/). Le relief et les obstacles autour de la station m’ont donné envie de développer [Azimut 08](/posts/logiciels/azimut-08/).

J’ai aussi essayé une J-Pole composée de trois demi-ondes. Le tube de cuivre s’est révélé un peu trop souple, d’où le renfort provisoire en bois.

{{< station "jpole" >}}

## Satellites et réception SDR

Pour les satellites en VHF/UHF, j’ai adapté une [Yagi bibande en mètre ruban](/posts/antennes/tapemeasure/). J’ai également construit et réglé une antenne quadrifilaire hélicoïdale (QFH) pour 1,7 GHz.

{{< station "sat" >}}

Pour QO-100, la réception associe une tête Bullseye et un SDR. À l’émission, j’utilise un LibreSDR AD9363 et un amplificateur de 10 W. Deux projets OpenWebRX+ en sont sortis, [un cadran sonore pour pointer la parabole](/posts/satellites/qo-100-pointage-openwebrx/) et [une correction de fréquence pour le FT8](/posts/satellites/qo-100-afc-ft8/).

## Trois montages à comparer

Pour adapter une antenne au terrain, voici trois exemples tirés des dossiers du blog. Les photos de la verticale et du dipôle éventail montrent des réalisations d’autres radioamateurs.

{{< station "dossiers" >}}

## Trafic et QSL

Vous pouvez consulter [la carte de mes QSO sur Wavelog](https://adrasec08.fr/wavelog/index.php/visitor/exportmap/f4egm) et [ma fiche QRZ](https://www.qrz.com/db/F4EGM). J’accepte les QSL par courriel ou via eQSL.

Je suis membre du [radio-club F4KJP](/posts/associations/) et de l’[ADRASEC 08](https://adrasec08.fr/). [Retrouver mon ancienne présentation en anglais](/posts/about/).

**73 et à bientôt sur l’air !**
