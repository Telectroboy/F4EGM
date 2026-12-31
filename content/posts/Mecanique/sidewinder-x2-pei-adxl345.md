---
title: "Sidewinder X2 et plateau PEI, une pince de 5,7 mm pour l’ADXL345"
date: 2026-12-31T16:55:00+01:00
draft: false
author: "F4EGM"
slug: sidewinder-x2-pei-adxl345
description: "Après le passage au PEI, Klipper propose 31,6 Hz sur l’axe Y. La pince de l’accéléromètre était-elle en cause ?"
summary: "Ma pince ADXL345 adaptée au plateau PEI, trois essais sur l’axe Y et le maillage à chaud. STL et relevés à télécharger."
tags: ["Impression 3D", "Sidewinder X2", "Klipper", "ADXL345", "PEI"]
cover:
  image: "/posts/mecanique/x2-pince-adxl345.png?v=195"
  alt: "Pince ADXL345 modifiée et coupe du mors ouvert à 5,7 mm"
  hiddenInSingle: true
---
Depuis que j’ai installé [cette plaque flexible PEI de 310 mm](https://www.amazon.fr/dp/B09T6S6PHJ) sur ma Sidewinder X2, je devais forcer pour enfiler la pince de l’ADXL345. Pour mesurer les vibrations du plateau, je voulais une fixation stable et facile à remettre au même endroit.

## Une seule cote à changer

J’ai mesuré **5,7 mm au bord du plateau, toutes couches comprises**. Sur la pince de [freakyDude](https://www.thingiverse.com/thing:5511453), j’ai décalé le mors court de 1,9 mm. L’ouverture passe ainsi de 3,8 à 5,7 mm sans toucher à la fixation du capteur.

[![Vue de la pince et détail de l’ouverture de 5,7 mm](/posts/mecanique/x2-pince-adxl345.png?v=195)](/posts/mecanique/x2-pince-adxl345.png?v=195)

**[Télécharger la pince STL et les relevés CSV (ZIP)](/posts/mecanique/x2-adxl345-57.zip?v=195)**

Mesurez votre plateau avant d’imprimer, je n’ai ajouté aucun jeu. Pour une première installation, récupérez aussi la pièce `fd-ADXL345_Mount_V2` sur [Thingiverse](https://www.thingiverse.com/thing:5511453). L’adaptation de la pince est sous [licence CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr).

J’ai imprimé la pince à plat, sans supports, en PETG blanc Multicomp Pro MC011467. Avec une buse de 0,4 mm, j’ai choisi des couches de 0,20 mm, quatre parois et 50 % de remplissage. Buse à 235 °C et plateau à 75 °C.

## Trois essais sur le plateau

L’ancien réglage du filtre EI était de **40 Hz**. Voici les fréquences proposées par Klipper avec le PEI en place, toujours pour le filtre EI sur l’axe Y.

| Fixation de l’ADXL345 | Plateau | Fréquence |
|---|---:|---:|
| Pince d’origine | ≈ 20 °C | 31,4 Hz |
| Même pince refixée | ≈ 20 °C | 31,2 Hz |
| Pince de 5,7 mm | 67 à 61 °C | 31,6 Hz |

Seulement **0,4 Hz** entre les deux derniers essais, malgré la différence de température. La nouvelle pince facilite le montage. Pour expliquer la baisse par rapport aux 40 Hz enregistrés, je soupçonne surtout le poids supplémentaire du PEI. Sur la X2, le plateau entier se déplace en Y. À rigidité égale, une masse plus importante abaisse la fréquence de résonance. Il faudrait refaire l’essai sans PEI à température identique pour vérifier cette piste.

Avec l’ADXL345 sur la tête, Klipper recommande **MZV à 49,6 Hz en X**. J’ai conservé **EI à 31,6 Hz en Y** et limité l’accélération à **1 800 mm/s²** pour éviter un lissage excessif des détails.

## Le maillage à 70 °C

Une fois le capteur retiré, j’ai enregistré le profil `PEI_70`. Sur les 25 points palpés, l’écart entre le point le plus bas et le plus haut atteint **0,185 mm**.

[![Maillage à 70 °C, de −0,053 à +0,132 mm sur 25 points](/posts/mecanique/x2-maillage-70.png?v=195)](/posts/mecanique/x2-maillage-70.png?v=195)

Pour refaire les mesures sur votre machine, voici [le montage de freakyDude](https://blog.freakydu.de/posts/2023-03-22-install_adxl345_calibrate_inputshaper_sidwinder_x2/) et [la procédure Klipper](https://www.klipper3d.org/Measuring_Resonances.html).
