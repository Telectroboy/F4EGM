---
title: "Dipôle éventail : trois dipôles pour quatre bandes HF ?"
date: 2026-12-30T02:00:00+01:00
draft: false
categories: ["Antennes"]
showToc: true
summary: "Six brins et un seul coaxial pour les bandes 40, 20, 15 et 10 m. Photos de montage, calculateur de longueurs, simulations NEC-2 et réglage au VNA."
author: "F4EGM"
description: "Vérification d'une vidéo sur les dipôles parallèles 40/20/10 m, harmonique sur 15 m, couplages mutuels, choix du balun de courant et réglage au VNA."
tags: ["antennes", "HF", "dipôle", "balun", "DX", "mesures"]
cover:
  image: "https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-eventail/DU1AU-boitier-alimentation.jpg"
  alt: "Boîtier ouvert de DU1AU avec les fils bleus du dipôle éventail"
  caption: "Boîtier de jonction du dipôle 40/20/15 m d’[Anthony Guiller E. Urbano, DU1AU](https://para.org.ph/para-diy-40m-20m-15m-hf-fan-dipole-by-anthony-urbano-du1au.html). Son montage utilise un dipôle dédié au 15 m."
---

**Peut-on couvrir quatre bandes HF avec six brins de fil et un seul coaxial ?** Oui, à condition de vérifier ce que fait la paire du 40 m sur 15 m. Sur le montage présenté dans la vidéo, les trois dipôles sont taillés pour 40, 20 et 10 m. Sur 15 m, le fil du 40 m peut fonctionner sur son troisième mode. Dans la [simulation à 45°](#simulation), le ROS atteint pourtant 8,61 à 21,300 MHz. Il faut donc vérifier cette bande avant de considérer le montage comme opérationnel.

Pour préparer la coupe, comptez **36,21 m de fil** avec les fréquences et la marge proposées ici, plus les connexions. Si le jardin est étroit, commencez par vérifier l’envergure du 40 m dans le [calculateur interactif](#calculateur). Vous pouvez aussi [replier les extrémités du dipôle](/posts/antennes/dipole-coude/). Dans ce cas, il faudra refaire les mesures une fois les autres brins en place.

## 1. Retrouver la publication d'origine

La vidéo donne trois longueurs par demi-dipôle. Elles correspondent exactement au tableau de Richard P. Clem, W0IS, dans *A Fan Dipole for 80 through 6 Meters*, publié dans **QST en juin 2010** [1].

Une nuance mérite d'être relevée : W0IS utilisait quatre dipôles (80, 40, 20, 10 m), et non trois comme dans la vidéo. Ses huit brins partaient dans plusieurs directions, à environ 45° les uns des autres, en V inversé. Son 80 m était en partie coudé ; il a dû l'allonger d'environ 1,22 m par côté. Il n'a pas retouché les autres longueurs finales. Il utilisait un coaxial RG-8X et une alimentation directe, tout en conseillant habituellement un balun.

| Dipôle | Par brin (m) | Longueur des deux brins (m) | Vidéo |
|---|---:|---:|---|
| 80 m | 20,117 | 40,234 | absent |
| 40 m | 9,906 | 19,812 | oui |
| 20 m | 5,029 | 10,058 | oui |
| 10 m | 2,515 | 5,029 | oui |

Soit **34,90 m de fil** pour la version simplifiée sans compter les connexions et la marge de taille. Le 15 m est obtenu par un mode d'ordre supérieur du dipôle 40 m ; ce n'est pas un quatrième dipôle.

![Plan à l'échelle de trois paires de brins, axes décalés de 45°](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-eventail/01-geometrie.png)

*Figure 1 — Une géométrie possible, à plat, reprenant les longueurs de W0IS. Le plan du montage d'origine comporte huit brins ; celui-ci est une proposition à six brins, non un relevé de son installation.*

## 2. Pourquoi un seul coaxial suffit

Le fan dipole est un ensemble de dipôles alimentés en parallèle. Tous les brins d'un côté rejoignent une borne ; leurs homologues rejoignent l'autre borne. Il n'y a ni trappe ni dispositif de commutation. L'ARRL décrit ce principe dans sa documentation sur les antennes multibandes [2].

![Schéma des trois impédances en parallèle alimentées par coax et choke](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-eventail/02-alimentation.png)

Dans un premier modèle, où l'on néglige le couplage électromagnétique, les impédances de chacune des trois branches s'additionnent en admittance :

**Y = 1/Z₄₀ + 1/Z₂₀ + 1/Z₁₀**, puis **Zentrée = 1/Y**.

Les branches reçoivent la même tension différentielle V. Le courant de chaque branche vaut Iᵢ = V/Zᵢ. Une branche dont l'impédance au point d'alimentation est élevée absorbe habituellement moins de courant. Cela explique l'impression de sélection automatique.

Prenons un exemple fictif, choisi pour illustrer le calcul (pas une mesure sur ces fils) : Z₄₀ = 60 Ω, Z₂₀ = 600 + j800 Ω, Z₁₀ = 300 − j400 Ω. L'impédance résultante vaut 54,05 − j2,34 Ω, soit un ROS d'environ 1,09 sur 50 Ω. Les amplitudes des courants dans les deux branches hors résonance valent respectivement 6 % et 12 % de celle du dipôle principal. La répartition de la puissance active acceptée, dans ce modèle sans couplage, est d'environ 90,3 %, 3,2 % et 6,5 %. Puissance active acceptée ne signifie pas automatiquement puissance rayonnée.

Le ROS se calcule avec Γ = (Zentrée − 50)/(Zentrée + 50) et ROS = (1 + |Γ|)/(1 − |Γ|).

Le vrai système est plus subtil. Chaque fil rayonne et induit des courants sur les autres. Une description complète fait intervenir des impédances mutuelles : Vᵢ = Σⱼ Zᵢⱼ Iⱼ. Les termes hors diagonale dépendent des longueurs, positions, angles, hauteurs et environnement. Même un brin présentant un courant faible au point commun peut porter du courant induit ailleurs.

**Le signal n'est pas « dirigé » exclusivement vers un seul dipôle.** C'est une répartition de courants RF qui dépend de la fréquence et de la géométrie.

## 3. Comment le 40 m fonctionne sur 15 m

Pour un fil mince en espace libre, la longueur électrique du dipôle fondamental est λ/2. Les modes impairs (3λ/2, 5λ/2…) ont eux aussi un maximum de courant au centre dans le modèle de courant sinusoïdal idéal. Pour le 40 m, 3 × 7,100 MHz = 21,300 MHz, au sein du 15 m.

![Courant stationnaire normalisé sur le même fil à la fondamentale et au troisième mode](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-eventail/03-courants.png)

*Figure 3 — À la fondamentale, une demi-onde électrique ; au troisième mode, trois demi-ondes, avec inversions de phase. Représentation idéale, pas une mesure sur le fan dipole.*

Sur un fil réel, l'effet d'extrémité, l'isolation, le diamètre, le voisinage des autres fils et le balun déplacent les résonances. Il n'est pas certain que le troisième mode soit centré sur une fréquence exactement triple du minimum de ROS du 40 m. Mesurer les deux bandes est indispensable.

Exemple : à 21,300 MHz, λ = 14,075 m. Le fil de 19,812 m mesure environ 1,408 λ géométrique. On parle donc de mode électrique proche de 3λ/2, pas de 1,5 λ exact mesuré au mètre ruban. À l'inverse, à fréquence approximativement double (14,2 MHz), le dipôle long est proche d'un mode d'onde entière, avec faible courant idéal au centre, donc impédance élevée — sans que cela rende le fil invisible.

Ajouter un dipôle 15 m distinct pourrait faciliter un objectif de résonance particulier, mais il se trouverait en concurrence avec le troisième mode du 40 m. Deux branches de 70 et 100 Ω purement résistives en parallèle donneraient 41,18 Ω dans le modèle simplifié, pas une sélection parfaite. Cebik W4RNL explique précisément cette difficulté lorsque les fréquences ont un rapport voisin de 3 [4].

## 4. Ce que montrent réellement les mesures

W0IS a publié une courbe de ROS (figure 2 de [1]). Voici une lecture approximative des extrémités, utile pour éviter de promettre 1:1 partout.

| Bande | Intervalle du graphique (MHz) | ROS au début (≈) | ROS à la fin (≈) |
|---|---|---:|---:|
| 80 m | 3,5–4,0 | 1,8 | 3,0 |
| 40 m | 7,0–7,3 | 1,3 | 2,9 |
| 20 m | 14,0–14,4 | 1,1 | 2,2 |
| 15 m | 21,0–21,5 | 1,1 | 1,9 |
| 10 m | 28,0–29,7 | 2,0 | 2,7 |
| 6 m | 50,0–50,1 | 2,1 | 3,0 |

Lecture visuelle à environ ±0,1 à ±0,2 de ROS. Le minimum du 10 m est proche de 1,4, celui du 15 m proche de 1,0. Chaque bande possède sa propre échelle horizontale. Certains intervalles sont ceux de la publication américaine, et ne constituent pas une autorisation d'émettre en France. Le montage quatre paires est différent du montage trois paires proposé ; les données ne constituent pas une mesure de ce dernier. W0IS précise en outre que son ROS-mètre sous-estimait le ROS lorsqu'il dépassait 2:1. L'essai sur 6 m couvre seulement 100 kHz ; le 12 m ne donnait pas de résultat satisfaisant.

La finesse du réglage est confirmée par une étude comparative publiée par J. Grebenkemper, KA3BLO, dans QST en mai 1985 [3]. Sur ses deux dipôles rapprochés de 5,08 cm, les longueurs et largeurs de bande changeaient en fonction de la longueur du deuxième dipôle. Il a aussi testé un ensemble 40/30/20/10 m : sur 20 m, la largeur de bande pour un ROS inférieur à 3:1 était inférieure à 2 %, soit moins de 284 kHz si on la rapporte à 14,2 MHz. Ce résultat n'est pas une limite universelle, mais une démonstration expérimentale des interactions. Il signale que, dans ses montages, les dipôles courts requéraient souvent quelques pour cent de longueur supplémentaire. W0IS a choisi un éventail plus ouvert précisément pour limiter le phénomène.

## 5. Et le balun ? Un 1:1 en courant, oui !

La vidéo montre une alimentation simplifiée. Le point commun est une charge à peu près symétrique (aussi appelée équilibrée), tandis que le coaxial est asymétrique. Sans dispositif de découplage, un troisième trajet de courant RF peut apparaître : la face extérieure de la tresse du coaxial, laquelle ne doit pas se confondre avec la face interne portant le courant différentiel de retour.

**Je recommande un balun de courant 1:1 de type Guanella ou un choke coaxial ferrité approprié, placé au plus près du point commun.** En mode différentiel, il transmet le signal sans rapport d'impédance voulu. Pour le mode commun, il présente au contraire une forte impédance. Un balun de tension ou une simple adaptation 4:1 n'est pas le bon choix par défaut. Un 49:1 est destiné à une autre topologie (par exemple EFHW), et n'est pas justifié ici. Le choke n'est pas un tuner.

![Schéma du coaxial : courant différentiel et mode commun](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-eventail/05-choke.png)

*Figure 4 — À la jonction équilibrée, le choke oppose une impédance au courant de gaine ; les courants différentiels de transmission ne sont pas bloqués.*

Pour couvrir 7–29,7 MHz, l'idéal est un modèle dont la courbe mesurée de Zcm est élevée sur **toutes** les bandes. On peut viser plusieurs kΩ (par exemple 3 à 5 kΩ comme objectif pratique, non comme seuil universel), avec composante résistive importante, sans résonance défavorable. Les mesures de Steve Hunt, G3TXQ [5], comparent matériaux, nombre de spires et nombre de tores, et montrent qu'un enroulement de coax dans l'air n'est pas automatiquement un choke large bande. Choisir la configuration sur ses courbes, puis mesurer l'exemplaire construit. Une ferrite de mélange 31 ou 43 n'est pas à elle seule une garantie. Tenir compte de la puissance, du cycle d'émission des modes numériques, de la tenue en tension, de la température et du rayon de courbure du coax. Pour illustration, G3TXQ a mesuré pour un de ses Guanella 1:1 sur FT240-43 avec 7 spires des modules d'environ 0,89 kΩ à 3 MHz, 1,86 kΩ à 10 MHz et 2,77 kΩ à 30 MHz [6] : le rapport de transformation de 1:1 ne renseigne donc pas sur le niveau de suppression de mode commun.

Même si le ROS est bon sans choke, cela ne prouve pas l'absence de courant sur la gaine. Une pince de courant RF et des mesures comparatives du S11 avant/après installation sont utiles. Modifier la position du coax, ou simplement le toucher en réception, peut révéler une sensibilité, sans être à lui seul un diagnostic quantitatif. Un retour HF, un diagramme asymétrique et un bruit capté par la descente sont autant de problèmes possibles. Un deuxième choke côté station peut compléter le premier si les mesures le justifient.

À la différence d’une [verticale DX Commander](/posts/antennes/radiales-dx-commander/), le dipôle n’a pas besoin de radiales : chaque paire comporte déjà ses deux brins conducteurs. Cela n'exonère pas de la mise en sécurité de la station ni de la protection contre la foudre.

## 6. Préparer les six brins

La formule pratique ARRL [7] pour un dipôle entier est :

**L (m) = 142,6464/f** avec f en MHz, et **un brin l (m) = 71,3232/f**.

Cette formule incorpore une estimation des effets d'extrémité ; ce n'est pas le facteur de vélocité du coaxial. La longueur libre idéale d'un demi-dipôle (un quart d'onde) est 74,9481/f m. L'ARRL conseille de couper plus long pour permettre le réglage. Voici une base sur trois fréquences indicatives, avec réserve de 3 % par brin (choix pratique, pas exigence physique universelle).

| Bande | f cible (MHz) | Un brin ARRL (m) | +3 % pour débiter (m) |
|---|---:|---:|---:|
| 40 m | 7,100 | 10,0455 | 10,3469 |
| 20 m | 14,200 | 5,0228 | 5,1734 |
| 10 m | 28,400 | 2,5114 | 2,5867 |

Prévoir environ 36,21 m de conducteur pour les trois paires à ces fréquences, auxquels ajouter la matière nécessaire aux connexions selon leur réalisation. Choisir les fréquences de son segment d'activité, en particulier pour CW, FT8 ou SSB, et vérifier les limites réglementaires.

Pour un V inversé symétrique, si le centre se situe à la hauteur H et que le fil descend d'un angle β sous l'horizontale : hauteur de l'extrémité = H − l sin β ; envergure horizontale = 2l cos β. Avec H = 10 m, l = 10,35 m et β = 15°, les extrémités du 40 m sont à environ 7,32 m et le débattement horizontal approche 20,0 m, hors haubanage. L'angle inclus du V est 180° − 2β. La géométrie exacte influe sur Zentrée et les diagrammes.

### Calculateur de dipôle éventail {#calculateur}

Sélectionnez **Dimensions W0IS** pour retrouver les longueurs fixes du tableau historique. Pour adapter les brins à votre fréquence, choisissez **Exemple ARRL + marge** puis modifiez les valeurs. L’export CSV donne le plan de coupe. Les impédances du dernier encadré sont des valeurs d’exemple indépendantes des dimensions.

{{< dipole-eventail >}}

## 7. Le DX : quelle direction et quelle hauteur ?

![Diagrammes normalisés de dipôles isolés en espace libre sur 40 et 15 m](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-eventail/04-diagrammes.png)

*Figure 5 — Modèle de rayonnement à courant sinusoïdal imposé : deux grands lobes pour λ/2, des lobes et des nuls supplémentaires pour 3λ/2. Chaque diagramme est normalisé séparément et aucune valeur de gain dBi n'en est déduite.*

Sur 40 m, un dipôle droit horizontal et isolé favorise les directions perpendiculaires au fil. Sur 15 m, le même dipôle excité sur le mode supérieur produit des directions privilégiées différentes. Le diagramme normalisé est obtenu avec la forme classique F(θ) = [cos(πr cos θ) − cos(πr)]/sin θ, où r est la longueur électrique en longueurs d'onde et θ l'angle depuis l'axe du fil. Les tracés montrent |F|² rapporté au maximum du mode correspondant. Ce n'est pas le diagramme calculé de l'ensemble des six brins.

Sol, inclinaison, structure, coaxial et couplage modifient les lobes et les angles d'élévation. Un centre à 10 m vaut seulement 0,24 λ sur 40 m, mais 0,47 λ sur 20 m, 0,71 λ sur 15 m et 0,95 λ sur 10 m. Un rayonnement important à forte élévation peut être recherché en régional ; un angle plus bas est souvent intéressant pour le DX. Aucune hauteur ni orientation ne garantit une liaison DX. L'antenne verticale DX Commander et le fan dipole horizontal ne sont pas interchangeables : polarisation, environnement, hauteur électrique et directions de rayonnement diffèrent. Comparer les antennes sur les mêmes trajets, à horaires proches, puissance identique et en répétant les essais.

W0IS mentionne avoir utilisé son antenne en QRP PSK31 (5 W) pour un diplôme Triple Play américain. Un autre amateur, DU1AU, rapporte des contacts lointains avec son fan dipole 40/20/15 m [8]. Ces expériences témoignent de faisabilité, pas d'un gain mesuré ni d'une supériorité sur une autre antenne.

## 8. Réalisation et réglage au VNA

- Préparer six brins initialement un peu trop longs, avec isolateurs, suspentes et séparation mécanique stable. Cintrer les retours de taille de la même façon à gauche et à droite.
- Installer le balun de courant 1:1 à l'alimentation, rendre la boîte étanche (boucle d'égouttement) et reprendre séparément les efforts de traction. Tenir les fils éloignés des masses métalliques, des branches et les uns des autres. Un montage proche de 45° entre brins adjacents est un bon point de départ si la place le permet ; aucune ouverture n'est magique.
- Mesurer le 40 m seul à sa hauteur définitive. Calibrer/reporter le plan de mesure à l'entrée de l'antenne (ou documenter exactement la longueur du coax et sa perte). Enregistrer R, X, S11 et ROS ; ne pas se contenter du minimum de ROS.
- Ajouter le 20 m puis le 10 m, en revérifiant après chaque ajout toutes les bandes. Mesurer le 15 m en même temps que le 40 m. Pour corriger une résonance trop basse, raccourcir les deux brins d'un dipôle à parts égales, et inversement si trop haute.
- Premier calcul d'estimation au voisinage d'une résonance isolée : l_nouveau ≈ l_actuel × f_mesurée / f_cible. Exemple : 10,35 m à 6,95 MHz pour atteindre 7,10 MHz donne environ 10,13 m, soit 22 cm par brin. Commencer par une correction partielle ; le couplage rend l'approximation imparfaite.
- Refaire les balayages complets du montage final et documenter la hauteur des extrémités, le diamètre/isolant du fil, les angles, le type de choke, la météo, la position du coax et les longueurs finales. Une courbe de ROS à l'entrée de station peut être artificiellement améliorée par les pertes de la ligne. Un tuner adapte le poste mais ne change pas le rendement de l'antenne proprement dite.
- Vérifier courant de gaine, échauffement et stabilité mécanique avant de monter en puissance. [Rester à distance des lignes électriques](https://www.arrl.org/electrical-safety), même en cas de chute du mât ou des fils. Veiller à l'inaccessibilité des extrémités (forte tension HF) et au respect des règles d'exposition au public [9].

## 9. Photos de réalisations

La photo en tête d’article montre les sorties séparées du boîtier de DU1AU. Voici deux autres façons de gérer la traction des fils et le raccordement du coaxial.

![Point central blanc avec deux paires de fils et coaxial raccordé par le bas](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-eventail/KU6Z-point-alimentation.jpg)

*Photo d’[Aaron, KU6Z](https://aaronryan.com/wordpress_ham/?p=155). Sur son dipôle 40/20 m, les deux fils de chaque côté partent du même support. L’entretoise blanche à gauche les maintient écartés.*

![Plaque centrale suspendue avec des boucles rouges et deux paires de fils](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-eventail/myGMRS-installation.jpg)

*Photo partagée sur le [forum myGMRS](https://forums.mygmrs.com/topic/7435-looking-for-advice-to-get-a-wire-up/). Les boucles rouges permettent de distinguer la liaison électrique des points d’ancrage mécaniques.*

## 10. Simuler l’antenne et préparer les mesures {#simulation}

Le modèle NEC-2 reprend les longueurs de W0IS pour les trois paires, avec un centre à 10 m et des brins inclinés de 15° vers le sol. Les axes du 20 et du 10 m sont à +45° et −45° de celui du 40 m. Le sol est modélisé avec εr = 13 et σ = 0,005 S/m. Le fil nu a un rayon de 0,6 mm. Un segment central de 0,10 m s’ajoute aux brins et reçoit la source idéale.

Voici quatre points extraits des balayages réalisés avec nec2c. Le ROS est calculé sur 50 Ω au point d’alimentation.

| Bande | Fréquence (MHz) | R (Ω) | X (Ω) | ROS simulé |
|---|---:|---:|---:|---:|
| 40 m | 7,100 | 49,4 | -26,7 | 1,70 |
| 20 m | 14,200 | 42,8 | -43,0 | 2,48 |
| 15 m | 21,300 | 67,0 | -149,2 | 8,61 |
| 10 m | 28,400 | 57,8 | -24,4 | 1,60 |

**Sur 15 m, la réactance reste fortement capacitive.** À 21,300 MHz, la partie résistive de 67 Ω paraît proche de 50 Ω, mais la réactance de −149 Ω porte le ROS à 8,61. En affinant la segmentation de chaque brin (149, 75 et 37 segments au lieu de 99, 50 et 25), on obtient encore 8,30 à cette fréquence. Ce contrôle ponctuel confirme la difficulté d’adaptation dans cette géométrie. Il ne suffit pas à garantir la précision de l’ensemble du modèle.

La courbe de W0IS correspond à une installation différente, avec une quatrième paire pour le 80 m. Ici, le coaxial, le choke, l’isolant et les obstacles voisins sont absents du modèle. En pratique, **balayez le 15 m avant et après chaque retouche du 40 m**. Si les deux bandes ne s’accordent pas ensemble, essayez une autre ouverture des brins et comparez les deux courbes avant de recouper.

Les 172 points des quatre balayages à 45° figurent dans `simulation-45.csv`. Les autres fichiers NEC permettent de faire varier l’ouverture et le sol.


[Télécharger les 32 modèles NEC-2, les tableaux CSV et les cinq schémas SVG sur GitHub](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/dipole-eventail/dipole-eventail-donnees.zip)

Pour comparer les essais au VNA, le fichier `mesure-vna-template.csv` permet de noter les résultats à chaque changement de configuration. Gardez une série de référence avant de retoucher les fils.

## Conclusion

Pour réaliser ce fan dipole, je partirais sur trois paires de brins distinctes, un éventail suffisamment ouvert, un vrai choke 1:1 de courant adapté à 7–30 MHz, puis un réglage progressif au VNA dans la géométrie finale.

Un seul coaxial ne veut pas dire un seul radiateur actif au sens strict. Le ROS et le diagramme résultent de l'ensemble du système. La prochaine étape intéressante serait une campagne de mesures F4EGM sur site, avec comparaison des trois dipôles seuls puis réunis, et un test avec et sans choke.

### Sources

1. Richard P. Clem, W0IS, *A Fan Dipole for 80 through 6 Meters*, QST, juin 2010, tableau 1 et fig. 2. [PDF original](https://w0is.com/miscpages/W0ISfandipole.pdf).
2. ARRL, [Trap Dipoles & Parallel Poles](https://www.arrl.org/trap-dipoles-parallel-poles).
3. J. Grebenkemper, KA3BLO, *Multiband Trap and Parallel HF Dipoles — A Comparison*, QST, mai 1985, p. 26–31, section The Parallel Dipole et fig. 9. [Archive du numéro](https://www.worldradiohistory.com/Archive-DX/QST/80s/QST-1985-05.pdf#page=28).
4. L. B. Cebik, W4RNL, [2-M/70-CM Dual-Band Yagi for the Home Builder](https://antenna2.github.io/cebik/content/vhf/2-70.html), discussion du rapport 2:1/3:1 et des courants sur deux dipôles, pas une étude directe du fan HF étudié ici.
5. Steve Hunt, G3TXQ, [Common-mode chokes](https://karinya.net/g3txq/chokes/), séries de mesures d'impédances de mode commun.
6. Steve Hunt, G3TXQ, [Baluns](https://www.karinya.net/g3txq/baluns/baluns.pdf), février 2015, comparaison de topologies et impédances CM mesurées.
7. ARRL, [Single Band Dipoles](https://www.arrl.org/single-band-dipoles), formule de départ et taille.
8. Anthony Guiller E. Urbano, DU1AU, [DIY 40 m, 20 m, 15 m HF Fan Dipole](https://para.org.ph/para-diy-40m-20m-15m-hf-fan-dipole-by-anthony-urbano-du1au.html), février 2022.
9. ANFR, [Périmètres de sécurité](https://www.anfr.fr/maitriser/les-installations-radioelectriques/perimetres-de-securite).

*73, F4EGM — article de travail documenté ; les mesures propres à la version étudiée restent à effectuer.*
