---
title: "Un porte-filtre imprimé en 3D pour ma VMC Atlantic Duocosy"
date: 2027-01-01T20:42:00+01:00
draft: false
author: "F4EGM"
slug: filtre-vmc-atlantic-duocosy
description: "Deux pièces identiques en PETG, six queues d’aronde et une soudure à l’air chaud pour fabriquer un cadre réutilisable de 400 × 190 × 22 mm."
summary: "Du filtre encrassé à la mise en place dans la Duocosy, voici les photos, les fichiers STL et mes réglages pour imprimer ce support en deux fois."
tags: ["Impression 3D", "VMC", "Atlantic Duocosy", "PETG", "Sidewinder X2"]
cover:
  image: "/posts/mecanique/filtre-vmc-atlantic-duocosy/filtre-encrasse.jpg"
  alt: "Le cadre blanc en PETG à côté du filtre plissé encrassé de ma Duocosy"
  hiddenInSingle: true
---
En sortant le filtre de ma Duocosy, j’ai retrouvé une belle couche de poussière entre les plis. Vu le prix du jeu de filtres Atlantic 412193, j’ai cherché un moyen de garder le cadre pour ne remplacer que la partie filtrante.

[![Le cadre réutilisable au-dessus du filtre encrassé, tous deux posés sur la table](filtre-encrasse.jpg)](filtre-encrasse.jpg)

**[Télécharger les deux STL, le plan et la notice de montage (ZIP)](duocosy-f4egm.zip)**

Pour un cadre complet, imprimez **deux fois** le fichier `Demi_cadre_renforce.stl` à 100 %, sans miroir. Le petit fichier `Essai_renforce.stl` permet de vérifier l’emboîtement avant de lancer les grandes pièces.

## Faire tenir 400 mm sur un plateau de 300 mm

Chaque moitié mesure **240 × 190 × 22 mm**. Les deux grands côtés se recouvrent sur 40 mm et six queues d’aronde relient les grilles au centre. J’ai simplement tourné la deuxième pièce d’un demi-tour sur la table.

[![Les deux demi-cadres séparés, avec leurs languettes et leurs queues d’aronde](deux-demi-cadres.jpg)](deux-demi-cadres.jpg)

[![Plan des six queues d’aronde, des recouvrements de 40 mm et des quatre perçages par bord](assemblage.png)](assemblage.png)

## Ce qui a changé entre les deux impressions

Le premier essai s’est décalé en cours d’impression. Je soupçonne la buse d’avoir accroché la grille. J’ai ajouté un saut en Z de **0,4 mm** lors des rétractions et conservé la même première couche pour les deux impressions réussies.

<div class="station-grid">
<figure><a href="grille-petg.jpg"><img loading="lazy" src="grille-petg.jpg" alt="Premières couches de la grille blanche sur le plateau PEI"></a><figcaption>La grille s’imprime à plat, sans supports.</figcaption></figure>
<figure><a href="parois.jpg"><img loading="lazy" src="parois.jpg" alt="La tête de la Sidewinder X2 termine les parois du demi-cadre"></a><figcaption>Les parois approchent de leur hauteur finale de 22 mm.</figcaption></figure>
</div>

Sur ma [Sidewinder X2 sous Klipper](/posts/mecanique/sidewinder-x2-pei-adxl345/), j’ai utilisé du PETG blanc Multicomp Pro MC011467, une buse de 0,4 mm à 235 °C et le plateau PEI à 75 °C. J’ai gardé quatre parois et des couches de 0,20 mm. La première fait 0,24 mm à 17 mm/s. La bordure de 4,4 mm, espacée de 0,16 mm, se retire facilement.

| Réglage | Première moitié | Deuxième moitié |
|---|---:|---:|
| Remplissage | Gyroïde 30 % | Concentrique 25 % |
| Débit après la première couche | 95 % | 94 % |
| Durée relevée hors préparation | 9 h 21 | 4 h 29 |

Le remplissage concentrique suit les longs côtés. En comparant les fichiers, je suis passé d’environ 19 400 levées de buse à moins de 1 000. J’ai aussi augmenté les vitesses. À 150 mm/s, des fils sont apparus et j’ai ralenti. Ces temps reflètent donc l’ensemble des réglages.

## Emboîtement et soudure

Deux coins de la première moitié se sont légèrement relevés, mais **les deux pièces se sont parfaitement emboîtées**. J’avais prévu quatre passages par côté pour des goupilles en filament de 1,75 mm. Pour solidariser le cadre, j’ai finalement soudé le PETG à l’air chaud.

<div class="station-grid">
<figure><a href="jonction.jpg"><img loading="lazy" src="jonction.jpg" alt="Gros plan du raccord et des quatre points sur le côté du cadre"></a><figcaption>Le recouvrement sur l’un des deux côtés.</figcaption></figure>
<figure><a href="cadre-assemble.jpg"><img loading="lazy" src="cadre-assemble.jpg" alt="Grille complète avec ses deux moitiés emboîtées"></a><figcaption>Le cadre terminé, vu côté logement du filtre.</figcaption></figure>
</div>

## Quel média filtrant choisir ?

[Atlantic indique deux filtres M5 pour la référence 412193](https://www.atlantic.fr/Ventiler-le-logement/Ventilation-de-tout-le-logement/Filtres-Ventilation-Double-Flux/Filtres-M5-pour-VMC-DUOLIX-DUOCOSY). Pour ce cadre, je recommande de choisir un **média filtrant M5 destiné à la ventilation**, adapté au débit de la VMC. Le logement mesure **386 × 176 × 20 mm** sur le plan. Mesurez le cadre fini avant de découper la nappe et ajustez-la sans laisser de jour sur les bords.

La grille doit soutenir le média en aval, dans le sens de l’air. Avant de refermer la trappe, vérifiez que le cadre coulisse sans forcer et que la nappe reste bien en place.

<figure style="max-width: 430px; margin: 1.5rem auto"><a href="insertion-vmc.jpg"><img loading="lazy" src="insertion-vmc.jpg" alt="Insertion du cadre garni de média blanc dans la trappe inférieure de ma VMC Atlantic"></a><figcaption>Le porte-filtre en cours d’insertion dans ma Duocosy.</figcaption></figure>

Atlantic recommande de contrôler les filtres tous les six mois et de les remplacer ensemble au moins une fois par an, plus tôt s’ils sont encrassés.
