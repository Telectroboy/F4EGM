---
title: "Faut-il vraiment tendre un dipôle HF en ligne droite ?"
date: 2026-12-30T01:00:00+01:00
author: "F4EGM"
draft: false
summary: "Comment faire tenir 20,12 m de fil dans un jardin de 13,72 m ? Sur 40 m, les retours horizontaux changent peu le gain dans la direction étudiée, mais déplacent la résonance. Simulations NEC-2, fichiers à télécharger et calculateur interactif."
description: "Vérification d'une vidéo sur les dipôles coudés, données W4RNL, comparaison des diagrammes et calculateur de dimensionnement pour petits jardins."
tags: ["HF", "Antennes", "Dipôle", "40m", "DX", "W4RNL", "NEC"]
categories: ["Antennes"]
cover:
  image: "https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-coude/geometrie.png"
  alt: "Dipôle droit et dipôle en U de 20,12 m dans un jardin de 13,72 m"
  hiddenInSingle: true
---

**Non, le fil peut suivre les limites du jardin.** Pour faire tenir 20,12 m de fil dans un jardin de 13,72 m de large, je garderais 12,19 m en ligne droite et je ramènerais près de 4 m de chaque côté, à l’horizontale. Je prévoirais aussi du fil en réserve pour le réglage.

Dans une vidéo de Sutresno Tri W [9], cette disposition coûterait environ un tiers de décibel. J’ai voulu vérifier ce chiffre et voir ce que devient le ROS quand on plie le fil sans en changer la longueur.

[Dimensionner son dipôle](#8-calculateur-interactif) · [Voir les résultats NEC-2](#simulation-nec)

On retrouve un résultat du même ordre dans les travaux de L. B. Cebik, W4RNL. Mais il faut regarder de quel coude il s'agit, à quelle hauteur se trouve le fil et surtout dans quelle direction on veut émettre.

## 1. Le cas montré dans la vidéo

Vers la 36ᵉ seconde, on voit un dipôle alimenté au centre, une section droite de 12,19 m et deux extrémités de 3,96 m, rabattues dans la même direction le long des limites du jardin. L'ensemble s'inscrit dans une largeur de 13,72 m. Vers 42 secondes apparaît la valeur de 1/3 dB. La vidéo illustre aussi des extrémités qui pendent, le réglage progressif du ROS et la nécessité de garder les pointes des fils hors de portée.

| Dimension | Longueur (m) |
|---|---:|
| Longueur totale du fil | 20,1168 |
| Partie centrale | 12,192 |
| Chaque extrémité | 3,9624 |
| Largeur du jardin | 13,716 |

Si l'antenne est centrée dans le jardin, il reste 0,762 m de marge de chaque côté (au sens géométrique seulement, pas une distance de sécurité). Il faut aussi réserver au moins la profondeur nécessaire aux deux retours et aux attaches isolantes. La partie centrale représente 12,192/20,1168 = 60,6 % de la longueur totale. L’envergure diminue de 39,4 % par rapport à la même longueur déroulée, sans supprimer du fil.

![Dimensions de la configuration de la vidéo, schéma original F4EGM](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-coude/geometrie.png)

La formule de départ de l’ARRL [1] donne une longueur en mètres de 142,6464/f, avec f en MHz. On l'arrondit souvent à 143/f. Pour 7,100 MHz :

- longueur d'onde dans le vide : λ = 299,792458 / 7,1 = 42,224 m ;
- demi-onde géométrique : 21,112 m ;
- longueur empirique du dipôle : 143/7,1 = 20,141 m ;
- fil de la vidéo : 20,117 m.

La longueur de départ est donc réaliste. La résonance exacte ne se déduit pas de ces dimensions car la proximité du sol, l'isolant du fil, les coudes et les objets voisins modifient l'impédance.

## 2. Pourquoi on peut plier les pointes

Sur un dipôle droit demi-onde, la distribution de courant peut être approchée par une sinusoïde. Si s est la distance signée le long du fil depuis son milieu, et L sa longueur totale :

I(s)/I₀ ≈ cos(πs/L), pour −L/2 ≤ s ≤ L/2.

Le courant est maximal au centre et tend vers zéro aux extrémités. En revanche, la tension RF peut être élevée à l'extrémité ouverte. Cette opposition courant/tension est classique [2,3]. La formule sert ici à comprendre et à construire un modèle pédagogique ; sur un fil coudé le courant réel dépend du couplage et des conditions aux limites.

![Distribution de courant approximative et position des coudes](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-coude/courant.png)

Dans le cas du dipôle de 20,1168 m, le courant au coude vaut cos(π × 12,192/20,1168 ÷ 2) ≈ 0,580 I₀. Ce n'est pas nul. La partie centrale représente environ 81,5 % de l'intégrale de l'amplitude du courant et 90,7 % de l'intégrale du carré de son amplitude, en utilisant cette loi de courant. Pour un ratio p = W/L :

- fraction de l'intégrale de |I| : sin(πp/2) ;
- fraction de l'intégrale de |I|² : p + sin(πp)/π.

Ces deux proportions ne sont **pas** des pourcentages de puissance rayonnée. Les contributions au champ s'ajoutent vectoriellement et dépendent de la phase, de la position et de l'orientation des segments. Deux pointes symétriques peuvent partiellement annuler leurs champs ; dans d'autres directions, elles produisent une composante de polarisation ou remplissent un creux du diagramme.

## 3. Les données de W4RNL : que vaut le tiers de décibel ?

Dans *Making a Dipole Fit the Space Available*, Cebik publie plusieurs séries de simulations d'un dipôle 80 m à 10,67 m de hauteur [4]. Il compare des extrémités verticales, horizontales et en zigzag. Les gains sont comparés à 45° d'élévation, pas forcément au maximum sur toute la sphère.

| Configuration | Partie centrale (m) | Total (m) | Gain à 45° (dBi) | Différence (dB) | R d'alimentation (Ω) |
|---|---:|---:|---:|---:|---:|
| Droit | 40,05 | 40,05 | 3,93 | 0 | 54,7 |
| Horizontal | 30,78 | 40,72 | 3,80 | −0,13 | 49,3 |
| Horizontal | 27,74 | 40,93 | 3,72 | −0,21 | 45,1 |
| Horizontal | 24,69 | 41,15 | 3,56 | −0,37 | 40,9 |
| Vertical | 30,78 | 40,60 | 3,51 | −0,42 | 52,4 |
| Vertical | 27,74 | 40,72 | 3,16 | −0,77 | 50,9 |
| Zigzag | 24,69 | 41,15 | 3,65 | −0,28 | 41,5 |

Données transcrites des tableaux de W4RNL, calcul des différences par soustraction. Sa colonne de taille nominale est la longueur centrale rapportée au dipôle droit de 40,05 m ; ce n'est pas la part centrale rapportée au fil coudé. Les 24,69 m sur 41,15 m donnent 60 % du fil coudé, presque exactement la proportion observée dans la vidéo. Un écart de −0,37 dB pour ce cas horizontal conforte donc l'ordre de grandeur annoncé. Il ne valide pas les dimensions exactes de la vidéo : bande, sol, hauteur et paramètres de calcul ne sont pas établis comme identiques.

![Écart de gain à 45 degrés dans les simulations publiées de W4RNL](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-coude/cebik-comparaison.png)

Le résultat est moins favorable si les extrémités descendent vers le sol. Les données disponibles dans cette série verticale s'arrêtent à 27,74 m de partie centrale, soit 68 % du fil coudé : on ne prolonge pas arbitrairement la courbe au-delà.

Cebik a aussi étudié les dipôles 40 m en U dans *Half-Length Dipoles*, partie 2 [5]. Pour une réduction plus radicale avec un milieu de 10,16 m, la longueur totale de fil atteint environ 20,97 m contre 20,39 m pour le dipôle droit. Les changements de gain, de largeur du lobe, de résistance au point d'alimentation et de bande passante n'évoluent pas tous de la même façon. Ses travaux comparant plusieurs moteurs de simulation [6] rappellent qu'un coude aigu présente aussi des difficultés de modélisation.

### Que représente 0,33 dB ?

Un tiers de dB d'écart de gain donne un rapport de puissance reçue 10^(−(1/3)/10) = 0,926, soit environ 7,4 % de moins dans cette direction, toutes choses égales par ailleurs. Avec 100 W, c'est l'équivalent de 92,6 W dans cette direction si le reste ne change pas. Cela ne veut pas dire que l'antenne dissipe 7,4 W : le diagramme peut redistribuer l'énergie. Sur une liaison HF réelle, un tel écart est souvent inférieur aux fluctuations de propagation.

## 4. Vérification numérique indépendante : 7,1 MHz, même fil

Pour isoler l'effet géométrique, j'utilise un modèle à courant prescrit. On découpe le fil en segments ; pour chaque segment i, on additionne le vecteur Iᵢ Δℓᵢ exp(jk n·rᵢ), où n est la direction d'observation et k = 2π/λ. On retranche sa composante parallèle à n puis on calcule le carré de la norme du champ transverse. La directivité D(n) = 4π U(n)/∫U dΩ (intégration sur la sphère ou sur l'hémisphère supérieur pour le sol idéal). La méthode suit l'intégrale classique du champ lointain pour un courant connu [2,3].

Hypothèses : fréquence 7,1 MHz, fil total 20,1168 m, partie centrale 12,192 m, chacun des retours 3,9624 m, alimentation au milieu. Comparaison au fil droit de même longueur, pas à deux antennes chacune réaccordée. Courant cosinus imposé, pertes nulles. Le sol idéal est un plan parfaitement conducteur : chaque segment reçoit une image avec signe opposé pour les composantes horizontales, même signe pour la verticale.

| Géométrie | Directivité maximale libre (dBi) | Écart vs droit (dB) | Directivité max sur sol idéal, hauteur centrale 10 m (dBi) | Écart vs droit (dB) |
|---|---:|---:|---:|---:|
| Droit | 0,65 | 0,00 | 7,65 | 0 |
| U horizontal | 1,87 | −0,25 | 7,47 | −0,18 |
| U inversé (pointes en bas) | 1,87 | −0,25 | 7,19 | −0,46 |
| Z horizontal | 1,99 | −0,13 | 7,55 | −0,10 |

Résultats du [modèle du calculateur](/outils/dipole-coude/calculs.js), pas de mesures terrain ni résultats NEC. La différence très faible dans le cas horizontal est cohérente avec l'ordre de grandeur de W4RNL. On ne doit pas assimiler directivité et gain réalisé : celui-ci inclut le rendement et la désadaptation. Le modèle ne résout pas la distribution réelle de courant, l'impédance, la résonance, les pertes du sol, ni les modes communs du câble. Il est donc impropre à prédire le ROS ou le gain effectif d'une installation.

### Simulation NEC-2 sur sol moyen {#simulation-nec}

J’ai ensuite repris les quatre formes dans **nec2c**, avec le même fil de cuivre nu de 20,1168 m et de 0,001 m de rayon. Le centre est à 10 m du sol. Le modèle utilise 101 segments, une alimentation centrale sans coaxial et un sol de Sommerfeld-Norton de permittivité relative 13 et de conductivité 0,005 S/m.

Le gain indiqué est celui de l’antenne à 7,1 MHz, à 10° d’élévation et perpendiculairement à la partie centrale. Il tient compte des pertes modélisées, hors désadaptation. Le ROS est calculé pour 50 Ω au point d’alimentation. La dernière colonne indique la fréquence où la réactance s’annule, estimée par interpolation sur un balayage de 6,8 à 7,4 MHz par pas de 10 kHz.

| Forme | Gain à 10° (dBi) | Impédance à 7,1 MHz (Ω) | ROS | Résonance (MHz) |
|---|---:|---:|---:|---:|
| Droit | −3,99 | 78,2 − j15,6 | 1,67 | 7,17 |
| U horizontal | −4,26 | 52,0 − j60,5 | 3,08 | 7,38 |
| Pointes en bas | −4,54 | 55,6 − j59,4 | 2,94 | 7,38 |
| Z horizontal | −4,36 | 53,6 − j61,5 | 3,09 | 7,39 |

Le passage du fil droit au U horizontal coûte **0,27 dB** dans cette direction à puissance acceptée égale. En revanche, la résonance monte d’environ **210 kHz**. Voilà pourquoi je garderais du fil en réserve. Même avec une résistance proche de 50 Ω, la réactance du U suffit à faire monter le ROS à plus de 3. Ces valeurs dépendent du sol et de la géométrie retenus.

[Télécharger les 16 modèles NEC-2 et les tableaux CSV, dont les balayages d’impédance](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-coude/dipole-coude-donnees.zip)

## 5. Et pour le DX ?

![Coupes de directivité en azimut à 15 degrés, modèle simplifié](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-coude/diagrammes-dx.png)

Il faut regarder le signal aux angles utiles à la liaison, par exemple 10° et 15° pour une exploration à faible élévation, plutôt que de comparer deux maxima. Les lobes peuvent changer avec la géométrie. La présence d'un plan de sol parfait dans le calcul augmente la directivité dans certaines directions par réflexion ; elle ne représente pas un sol de jardin réel.

Prenons le U horizontal à 7,1 MHz, observation perpendiculaire au fil central (azimut 90°), élévation 10°. Le calcul sur sol idéal donne −4,35 dBi à 10 m de hauteur centrale et +1,62 dBi à 20 m. L'amélioration dans cette direction approche 6 dB, contre quelques dixièmes de dB dus aux retours horizontaux dans ce même modèle. Les valeurs sont illustratives, pas des prévisions de signaux au QTH. En terrain réel, le type de sol, la hauteur, le relief et les obstacles modifient particulièrement la radiation à faible angle.

Pour le DX sur 40 m, je privilégierais donc les extrémités ramenées horizontalement si plusieurs supports permettent de conserver le fil haut. Si ce n'est pas possible, un U inversé bien isolé reste une solution à examiner. À faible hauteur, le maximum d'un dipôle horizontal peut se rapprocher du zénith : très utile en NVIS, mais ce n'est pas le critère premier d'un trafic DX.

Une verticale quart d'onde équipée de radiales, comme [une DX Commander avec son plan de sol](/posts/antennes/radiales-dx-commander/), a un mécanisme de rayonnement différent. Il faut comparer le gain à faible élévation et les pertes de sol des deux installations, avec leur alimentation réelle. Un chiffre de gain maximal de dipôle ne permet pas de trancher à lui seul.

## 6. Résonance, impédance et réglage

Coudes et capacités parasites modifient la longueur nécessaire. Dans les séries de Cebik, le fil total augmente lorsque le dipôle est coudé pour retrouver sa résonance. Cela rejoint l'idée de la vidéo selon laquelle le fil peut se comporter comme un dipôle électriquement plus court. L'effet exact, y compris son signe dans un environnement réel, n'est pas garanti.

Construire symétrique, prévoir de la réserve aux extrémités et mesurer l'antenne installée à faible puissance. Un VNA permet de relever R et X ; sans accès au point d'alimentation il faut dé-embedder correctement le câble. La résonance correspond approximativement à X = 0. Le minimum de ROS peut se produire à une autre fréquence.

En première approximation, si le fil résonne à f_mesurée avec une longueur L_actuelle, la longueur corrigée pour f_cible est L_nouvelle ≈ L_actuelle × f_mesurée / f_cible. Exemple : 20,1168 m, résonance à 7,000 MHz, cible 7,100 MHz. On obtient 19,833 m, soit environ 0,142 m à retirer par bras si on répartit symétriquement. Si la partie centrale est fixe et que l'on retouche uniquement les bouts, le changement de géométrie rend l'approximation moins exacte. Procéder par petites corrections et remesurer.

Le ROS sur câble de 50 Ω se calcule à partir de Γ = (Z−50)/(Z+50), avec ROS = (1+|Γ|)/(1−|Γ|). La puissance réfléchie à la charge vaut |Γ|² de la puissance incidente. Exemple : R=40,9 Ω, X=0 (résistance du U horizontal de W4RNL, supposé résonant) donne ROS ≈ 1,22. Attention : les 40,9 Ω sont issus d'un modèle 80 m, pas une mesure de l'antenne de la vidéo.

Installer un choke de courant 1:1 adapté à la fréquence et à la puissance au point d'alimentation lorsque le dipôle symétrique est alimenté en coaxial. Cela limite les courants de mode commun sur la face extérieure de la gaine. Éloigner le coaxial du fil rayonnant et surveiller les objets conducteurs à proximité. Un ROS faible ne prouve ni le rendement, ni l'absence de courants de gaine.

## 7. Quelques dimensions de départ

Pour un milieu équivalent à 60 % de L et deux retours de 20 % de L chacun, avec L ≈ 143/f :

| Bande | Fréquence exemple (MHz) | Total (m) | Milieu (m) | Chaque retour (m) |
|---|---:|---:|---:|---:|
| 80 m | 3,65 | 39,18 | 23,51 | 7,84 |
| 40 m | 7,10 | 20,14 | 12,08 | 4,03 |
| 30 m | 10,12 | 14,13 | 8,48 | 2,83 |
| 20 m | 14,20 | 10,07 | 6,04 | 2,01 |
| 15 m | 21,20 | 6,75 | 4,05 | 1,35 |
| 10 m | 28,50 | 5,02 | 3,01 | 1,00 |

Chaque ligne correspond à un dipôle monobande distinct. Les dimensions ne sont pas garanties résonantes. En multibande ou avec une EFHW de 41 m utilisée sur ses harmoniques, les maxima et les nœuds de courant se déplacent ; la règle du courant maximal au milieu ne se transpose pas directement. Une EFHW a en outre un transformateur et un chemin de retour à traiter. Les conclusions chiffrées de cet article concernent le dipôle demi-onde alimenté au centre.

## 8. Calculateur interactif

{{< dipole-coude >}}

Le calculateur permet de modifier la fréquence, la longueur du fil, la portée disponible, le sens des coudes, la hauteur et la direction du correspondant. Il compare le diagramme au dipôle droit de même longueur, puis aide à exploiter des mesures de VNA. La comparaison de directivité ne remplace ni une simulation NEC adaptée au QTH ni une mesure.

## 9. Faire des mesures reproductibles

1. Installer le dipôle droit puis le coudé autant que possible à la même hauteur ; noter coordonnées des fils, diamètre, isolation, sol et environnement.
2. Enregistrer avec un VNA les fichiers Touchstone S1P sur la bande, au plan de référence du point d'alimentation.
3. Noter les courants de gaine par sonde de courant HF à plusieurs positions sur le coaxial.
4. Si deux installations comparables sont possibles, alterner A/B avec puissance et chaîne identiques, sur plusieurs directions et fréquences, en utilisant un récepteur distant stable, des relevés WSPR ou Reverse Beacon Network. Alterner vite et répéter pour atténuer la variabilité de la propagation. Ne pas traiter des rapports SNR isolés comme des mesures absolues du gain.
5. Conserver les données brutes, faire apparaître la dispersion (médiane, quartiles et nombre de paires), et comparer aux modèles NEC réaccordés indépendamment.

Je n’ai pas réalisé ces essais sur le terrain. Les chiffres ci-dessus proviennent des travaux de W4RNL et des simulations décrites dans cet article.

## 10. Prudence avec les extrémités

Les pointes des fils peuvent être à haute tension HF. Les installer hors de portée de toute personne ou animal, utiliser des isolateurs prévus pour cet usage et tenir l'ensemble loin des lignes électriques, y compris en cas de rupture ou chute. Vérifier la puissance, le mode d'émission, l'exposition du public et le périmètre de sécurité applicable en France auprès de l'ANFR [7,8]. La hauteur minimale affichée par le calculateur renseigne sur la géométrie, pas sur la conformité ni sur une distance RF sûre.

## Sources

1. ARRL, [Single Band Dipoles](https://www.arrl.org/single-band-dipoles), dimensions et réglage initial.
2. University of Illinois, [Radiation, antennas, links, imaging](https://courses.physics.illinois.edu/ece458/458sp10.pdf), chapitre 4, champ lointain, intégrale du courant et dipôle demi-onde.
3. Richard Fitzpatrick, University of Texas at Austin, [Basic Antenna Theory](https://farside.ph.utexas.edu/teaching/jk1/Electromagnetism/node104.html), rayonnement du dipôle.
4. L. B. Cebik, W4RNL, [Making a Dipole Fit the Space Available (Antennas from the Ground Up, no 4)](https://antenna2.github.io/cebik/content/gup/gup4.html), tableaux de dipôles 80 m coudés.
5. W4RNL, [Half-Length Dipoles (for 40 Meters), Part 2](https://antenna2.github.io/cebik/content/wire/40hb.pdf), section sur l'antenne en U.
6. W4RNL, [Dipoles: Variety and Modeling Hazards](https://antenna2.github.io/cebik/content/amod/amod110.html), comparaison de moteurs NEC/MININEC et effets des coudes.
7. ANFR, [Périmètres de sécurité](https://www.anfr.fr/maitriser/les-installations-radioelectriques/perimetres-de-securite).
8. ARRL, [Electrical Safety](https://www.arrl.org/electrical-safety), installations et lignes électriques.
9. Vidéo de Sutresno Tri W, *Your Wire Antenna Doesn't Have to Be Straight*. Publication originale non retrouvée.


73, F4EGM.
