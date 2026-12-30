---
title: "Combien de radiales pour une verticale HF ? Les mesures de N6LF appliquées à la DX Commander"
date: 2026-12-30T00:46:00+01:00
draft: false
summary: "Avec 200 m de fil, faut-il privilégier la longueur ou le nombre de radiales ? Je compare les mesures de N6LF et propose un plan de 32 fils de 6 m pour la DX Commander, avec un calculateur interactif."
author: "F4EGM"
description: "Nombre de radiales, longueur, pertes dans le sol et rendement : ce que montrent les expériences de N6LF sur 40 mètres et les verticales multibandes."
tags: ["HF", "Antenne", "DX Commander", "Radiales", "N6LF", "DX"]
categories: ["Antennes"]
cover:
  image: "https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/radiales-dx-commander/plan-sol-32-radiales.png"
  alt: "Plan de sol de 32 radiales réparties autour d'une verticale"
  hiddenInSingle: true
---

Avec une bobine de 200 m de fil et une DX Commander dans le jardin, comment répartir le cuivre ? Sur 40 m, je pourrais couper une vingtaine de fils d’environ 10 m. Je commencerais plutôt par **32 radiales de 6 m**, si je dispose de 6 m autour du mât.

Pourquoi ce choix ? Sur son terrain, Rudy Severns (N6LF) a obtenu presque le même signal avec 32 fils de 6,40 m qu’avec 32 fils de 10,06 m. Ses essais portaient sur d’autres verticales. Voici comment j’en tire un point de départ pour la DX Commander.

[Accéder directement au calculateur de plan de sol](#calculateur-de-plan-de-sol)

## Le rôle des radiales

Une verticale alimentée à sa base doit disposer d'un chemin de retour du courant HF. Le sol réel, même humide, présente une résistance et absorbe une partie de l'énergie. Les fils raccordés à la masse du point d'alimentation réduisent les pertes dans la région proche du pied de l'antenne.

On peut écrire, dans un modèle simplifié, le rendement de rayonnement :

**η = Rr / (Rr + Rsol + Rconducteurs)**

Rr est la résistance de rayonnement, Rsol représente les pertes dans le sol et Rconducteurs les autres pertes résistives. Ces valeurs sont rapportées au même courant de référence.

Une antenne verticale très courte présente en général une faible résistance de rayonnement. Les pertes dans son environnement et dans sa bobine prennent alors une part bien plus importante. N6LF confirme expérimentalement que le plan de sol est souvent encore plus déterminant pour ce type de verticale [3].

## Qui est N6LF ?

Rudy Severns, radioamateur américain N6LF, a consacré une partie de ses travaux à l'étude des verticales HF et des systèmes de radiales. Il associe calculs, simulations NEC et mesures effectuées sur des antennes installées sur un terrain réel. Sa série d'articles *Experimental Determination of Ground System Performance for HF Verticals*, publiée dans QEX en 2009, est particulièrement intéressante.

Il ne se limite pas à mesurer le ROS au pied de l'antenne : il mesure aussi le niveau relatif du signal reçu à une distance déterminée. C'est cette distinction qui donne tout leur intérêt à ses résultats.

## 40 mètres : faut-il couper les radiales à un quart d'onde ?

À 7,2 MHz, N6LF compare des fils de 10,06 m et de 6,40 m. Ils sont posés sur le sol. La verticale est ajustée en longueur pour rester résonante au cours de cette série d'essais [1].

| Nombre de radiales | 10,06 m | 6,40 m |
|---:|---:|---:|
| 4 | 0 dB | +3,08 dB |
| 8 | +2,26 dB | +3,68 dB |
| 16 | +3,76 dB | +3,95 dB |
| 32 | +4,16 dB | +4,04 dB |

![Évolution du signal relatif selon le nombre et la longueur des radiales](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/radiales-dx-commander/n6lf-40m-longueurs.png)

*Figure 1. Retracé des mesures de N6LF, QEX, janvier-février 2009, partie 2, tableau 4. Référence commune : quatre radiales de 10,06 m. Les points sont mesurés. Les segments servent uniquement à guider la lecture.*

Le résultat surprenant apparaît avec quatre fils seulement : le raccourcissement des radiales améliore le signal de 3,08 dB. Avec seize fils, la différence entre les deux longueurs n'est plus que de 0,19 dB. À trente-deux fils, elle passe à 0,12 dB en faveur des fils longs.

Pourquoi ? Parce que le couplage des fils au sol modifie leur longueur électrique et la distribution du courant. Un petit nombre de radiales longues peut présenter une résonance défavorable et donner des pertes élevées dans le terrain. En augmentant le nombre de fils, on réduit la sensibilité du système à ces effets.

Il ne faut pas en conclure que raccourcir les fils améliore toujours le rendement. Les mesures dépendent notamment de la conductivité et de la permittivité du terrain. Le résultat de N6LF concerne les conditions de son site.

## Combien gagne-t-on réellement ?

Avec les fils de 10,06 m, le passage de quatre à seize radiales donne +3,76 dB. Cela correspond à un rapport de puissance de 10^(3,76/10), soit 2,38. Dans la direction de mesure, 100 W avec seize radiales produisent donc le même niveau de signal qu'environ 238 W avec la configuration de référence, toutes choses égales par ailleurs.

![Puissance de référence équivalente, sur la base de 100 W émis](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/radiales-dx-commander/puissance-equivalente.png)

Le passage de seize à trente-deux fils n'apporte ensuite que 0,40 dB dans cet essai. Avec des fils de 6,40 m, passer de quatre à seize apporte 0,87 dB, car la référence à quatre fils courts était déjà meilleure.

Dans une autre série d'essais, N6LF ajoute de 0 à 64 radiales autour de différentes verticales 40 m [3]. La plupart des améliorations apparaissent avec les seize premiers fils. Il observe aussi qu'une verticale chargée de type mobile gagne davantage à disposer d'un plan de sol étoffé qu'une verticale quart d'onde complète. Le point de rendement décroissant n'est donc pas universel.

## Quatre radiales surélevées contre soixante-quatre au sol ?

N6LF teste une autre approche sur 7,2 MHz. Il compare un grand nombre de radiales posées au sol avec quatre radiales et le point d'alimentation surélevés à environ 1,22 m [2].

![Mesure comparant les radiales au sol aux radiales surélevées](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/radiales-dx-commander/radiales-sol-surelevees.png)

| Configuration | Signal par rapport à quatre radiales au sol |
|---|---:|
| 4 au sol | 0 dB |
| 64 au sol | +5,8 dB |
| 4 surélevées à 1,22 m | +5,9 dB |

L'écart n'est que de 0,1 dB entre les deux derniers cas. Mais quatre radiales surélevées ne se comportent pas comme quatre fils simplement jetés sur la pelouse. Il faut maîtriser leur accord, leur symétrie, leurs courants et leur couplage au coaxial. N6LF relève lui-même que les systèmes surélevés sont sensibles aux asymétries.

Une installation surélevée doit aussi empêcher le contact avec les fils lors de l'émission : des tensions HF importantes peuvent apparaître aux extrémités. Pour un jardin et une verticale multibande au sol, je retiendrais plutôt un réseau de fils au niveau du terrain.

Les valeurs de cette expérience ne doivent pas être mélangées avec celles du tableau précédent : les conditions et le protocole de référence diffèrent.

## Ce que montre l'expérience multibande

La partie 6 des travaux de N6LF traite des bandes 40, 20, 15 et 10 m avec une verticale SteppIR réglable. Chaque essai est réalisé en ajustant la hauteur du radiateur pour retrouver la résonance sur la bande considérée. Le système de référence C2 utilise quatre radiales par bande, soit seize fils reliés simultanément [4].

| Radiales au sol | 40 m | 20 m | 15 m | 10 m |
|---|---:|---:|---:|---:|
| C7 : 4 × 10,06 m | −3,2 | −1,8 | −2,6 | −3,8 |
| C6 : 8 × 10,06 m | +0,1 | −0,6 | −1,1 | −1,3 |
| C2 : 16 multibandes | 0 | 0 | 0 | 0 |
| C3 : 32 multibandes | +0,2 | +0,3 | +0,3 | 0 |
| C5 : 16 × 10,06 m | +0,4 | +0,5 | +0,2 | −0,5 |
| C4 : 32 × 10,06 m | +0,9 | +1,0 | +0,8 | +0,4 |

*Valeurs en dB par rapport à C2, d'après le tableau 3 de la partie 6. Les longueurs des radiales dédiées sont proches de 10,06 m, 5,12 m, 3,44 m et 2,56 m pour les quatre bandes.*

![Signal relatif de différents réseaux au sol sur quatre bandes](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/radiales-dx-commander/n6lf-multibande.png)

Quatre fils quart d'onde sur 40 m seuls donnent des résultats médiocres sur plusieurs bandes. Les douze autres radiales de la configuration multibande contribuent aussi au retour HF sur 40 m, même si elles ont été coupées pour des fréquences supérieures.

On observe aussi des gains assez faibles entre C2 et C3, malgré une quantité de cuivre doublée. Le meilleur réseau de cette série parmi les configurations multibandes étudiées au sol est C4, mais il exige environ 322 m de fil pour un gain mesuré de 0,4 à 1 dB par rapport à C2. Cela ne constitue pas un résultat chiffré garanti sur une DX Commander.

## Application à la DX Commander

La famille DX Commander utilise plusieurs radiateurs verticaux raccordés à une platine d'alimentation commune. La platine de masse permet de raccorder les radiales. Le manuel constructeur [5] recommande en général des fils de 3 à 5 mètres, éventuellement de longueurs différentes, regroupés par quatre fils sur une cosse. Callum McCormick conseille de privilégier le nombre de fils lorsque la quantité de cuivre est limitée.

[Voir une photographie du pied d'une DX Commander sur eHam](https://www.eham.net/article/45472).

[Voir une installation en jardin chez KC2JAV](https://www.qsl.net/k/kc2jav/KC2JAV/Blog/Entries/2021/4/4_A_most_Excellent_multiband_vertical_antenna.html).

Un autre essai de N6LF [3] compare, sur une verticale 40 m raccourcie avec charge sommitale, seize radiales de 10,06 m à trente-deux de 5,18 m : les niveaux de signal sont très proches. Le nombre de fils varie du simple au double pour un métrage de cuivre presque identique.

Voici quelques configurations que j'envisagerais pour une DX Commander au sol, selon l'espace disponible. Ce sont des choix de conception à évaluer, et non des mesures effectuées sur cette antenne.

| Usage | Radiales | Longueur | Cuivre utile | Diamètre théorique |
|---|---:|---:|---:|---:|
| Portable légère | 16 | 3 m | 48 m | 6 m |
| Fixe économique | 24 | 4 m | 96 m | 8 m |
| DX fixe | 32 | 5 m | 160 m | 10 m |
| DX fixe, terrain disponible | 32 | 6 m | 192 m | 12 m |
| Densification | 48 | 5 m | 240 m | 10 m |

![Plan de sol proposé : 32 radiales de 6 m](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/radiales-dx-commander/plan-sol-32-radiales.png)

Avec 200 m de cuivre disponibles, 32 radiales de 6 m utilisent 192 m. Les 8 m restants servent de marge de coupe, de réparation ou de raccordement. Avec les 4 % de marge du calculateur, il faut prévoir 199,68 m au total. Un terrain étroit peut justifier une répartition asymétrique et des fils de longueurs différentes. Sur 80 m, prévoir si possible quelques fils plus longs et comparer sur le terrain. L'étude multibande de N6LF citée ici ne couvre pas le 80 m.

### Calculateur de plan de sol

Le calculateur permet de modifier le nombre de fils, leur longueur, les groupes de radiales et le budget de cuivre. Il calcule la géométrie, le métrage et une comparaison à quantité de fil identique. Un second onglet explore les données mesurées de N6LF sans inventer de gain intermédiaire.

{{< radial-calculator >}}

## Mise en œuvre

1. Installer un choke de courant de mode commun adapté aux bandes et à la puissance au pied de l'antenne. Le blindage extérieur du coaxial ne doit pas devenir un chemin de retour HF incontrôlé.
2. Répartir les radiales dans le jardin le plus régulièrement possible. Les éloigner en éventail dès la platine et éviter de les regrouper parallèlement.
3. Raccorder le cuivre à la platine avec des cosses adaptées, protéger les connexions de la corrosion et fixer les fils au sol pour éviter les risques de chute et de tondeuse.
4. Mesurer l'impédance au point d'alimentation et réajuster les éléments après avoir installé le plan de sol définitif.
5. Pour évaluer le gain réel, comparer lors de séries répétées à puissance acceptée et fréquence comparables. Un récepteur local distant et stable, placé hors champ proche, est préférable pour isoler les effets de propagation. WSPR ou FT8/PSK Reporter peuvent compléter l'essai sur plusieurs récepteurs et plusieurs jours, avec alternance rapide des configurations lorsque possible.

Un bon ROS n'est pas une mesure de rendement. Une verticale quart d'onde idéale présente une résistance de rayonnement proche de 36 Ω. Ajouter 14 Ω fictifs de pertes peut présenter environ 50 Ω et un ROS de 1:1, tout en dissipant près de 28 % de la puissance dans ces pertes. Ce calcul est un exemple simplifié, pas une mesure d'une DX Commander.

Pour le DX, le plan de sol limite les pertes locales, mais la nature du terrain à plus grande distance influence également les angles de départ bas. Il faut distinguer ces deux phénomènes.

73 de F4EGM.

## Références

1. [N6LF, QEX, janvier-février 2009, partie 2 : longueur et nombre de radiales](https://antennasbyn6lf.com/ARRL_articles/QEX%20Jan-Feb%202009%20Ground%20systems%20part-2.pdf).
2. [N6LF, QEX, mars-avril 2009, partie 3 : radiales au sol et surélevées](https://www.antennasbyn6lf.com/ARRL_articles/QEX%20Mar-Apr%202009%20Ground%20systems%20part-3.pdf).
3. [N6LF, QEX, mai-juin 2009, partie 4 : systèmes de radiales et gain](https://www.antennasbyn6lf.com/ARRL_articles/QEX%20May-Jun%202009%20Ground%20systems%20part-4.pdf).
4. [N6LF, QEX, novembre-décembre 2009, partie 6 : verticales multibandes](https://www.antennasbyn6lf.com/ARRL_articles/QEX%20Nov-Dec%202009%20ground%20systems%20part-6.pdf).
5. [DX Commander, manuel unifié v1.31, section Radials](https://dxcommander.com/wp-content/uploads/2024-Unified-DX-COMMANDER-User-Guide131.pdf).
6. [Site de Rudy Severns, N6LF](https://antennasbyn6lf.com/).
