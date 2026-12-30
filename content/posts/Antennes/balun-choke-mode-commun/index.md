---
title: "Balun 1:1, unun et choke RF : que fait chaque boîte ?"
date: 2026-12-30
author: "F4EGM"
draft: false
description: "Pourquoi un ROS de 1:1 peut coexister avec du courant sur la tresse, comment agit un choke RF et ce que valent les dB mesurés au banc."
summary: "Du dipôle à l’EFHW, je reprends mes échanges avec Geoffrey F4FVI pour expliquer le mode commun, distinguer baluns et ununs et comprendre les mesures de choke."
tags: ["HF", "Antennes", "Balun", "Mode commun", "ROS", "NanoVNA"]
categories: ["Antennes"]
ShowToc: true
cover:
  image: "https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/Antennes/balun-choke-mode-commun/courants-coax.png"
  alt: "Les trois courants RF représentés sur un coaxial en coupe longitudinale"
  hiddenInSingle: true
---

Après un QSO sur le relais de la Croix Scaille, Geoffrey **F4FVI** et moi avons échangé sur les baluns. Il avait réalisé un balun de tension et un choke à air. Sa question revenait à ceci : un choke RF mérite-t-il le nom de balun de courant ? Et si le ROS est déjà à 1:1, à quoi sert-il ?

**Un ROS de 1:1 indique une adaptation à l’endroit où on le mesure.** Du courant RF peut quand même circuler sur l’extérieur de la tresse. Au point d’alimentation d’un dipôle, un choke 1:1 aide à réduire ce courant et remplit ainsi le rôle de balun de courant. [Steve Hunt, G3TXQ — *Basic Baluns*](https://www.karinya.net/g3txq/baluns/baluns.pdf)

## Où passent les courants dans le coax ?

En HF, le courant du signal circule sur l’âme et son retour sur la **face intérieure** du blindage. Ces deux courants ont même amplitude et des sens opposés. La **face extérieure** peut porter un autre courant, qui emprunte un chemin de retour par le reste de l’installation et son environnement. Les flèches du schéma indiquent un sens à un instant donné, puisque les courants RF alternent. [G3TXQ — *Common-Mode Chokes*](https://gm3sek.com/wp-content/uploads/2019/01/G3TXQ-RC.pdf)

![Coax vu en longueur. Le courant de l’âme part à droite, son retour sur la face intérieure de la tresse va à gauche et un courant de mode commun peut circuler sur la face extérieure.](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/Antennes/balun-choke-mode-commun/courants-coax.png)

Ce courant extérieur, dit **de mode commun**, peut faire rayonner le câble et transporter des parasites en réception. Il peut apparaître quand les deux brins se couplent différemment au sol, à un mât ou au coax qui descend. Les 50 Ω décrivent l’impédance **entre les deux bornes** de l’antenne. L’équilibre dépend aussi de la façon dont chacune de ces bornes se couple à son environnement. C’est la nuance à apporter à l’idée que « Z reste constant et U ou I s’ajuste ». [G3TXQ — *Basic Baluns*](https://www.karinya.net/g3txq/baluns/baluns.pdf)

## Balun de tension, balun de courant, choke et unun

Le mot **balun** vient de *balanced–unbalanced* (symétrique–asymétrique). **Unun** vient de *unbalanced–unbalanced*.

| Terme | Ce qu’il fait |
| --- | --- |
| Balun de tension | Au passage du coax vers une charge symétrique, il cherche à imposer deux tensions égales et opposées par rapport à une référence commune. Avec des couplages différents de chaque côté, les courants peuvent différer. |
| Balun de courant 1:1 | Il favorise deux courants égaux et opposés en opposant une forte impédance au mode commun. Le rapport nominal d’impédance du signal utile est de 1:1. |
| Choke RF de mode commun | Il freine le courant de mode commun. Sur un dipôle alimenté en coax, il peut servir de balun de courant. Inséré plus bas sur le coax, il agit sur le courant de gaine à cet endroit. |
| Unun | Il relie deux circuits asymétriques. Sur une EFHW (*end-fed half-wave*, demi-onde alimentée en bout), un 49:1 ramène une impédance élevée vers celle du coax. |

Le rapport et le type de balun sont deux informations distinctes. Le Guanella 4:1 est un exemple de **balun de courant qui transforme aussi l’impédance**. L’isolation galvanique dépend du câblage et de la présence éventuelle d’un chemin conducteur entre l’entrée et la sortie. [G3TXQ — *Basic Baluns*](https://www.karinya.net/g3txq/baluns/baluns.pdf)

### Trois montages rencontrés dans l’échange

![Trois chaînes fonctionnelles. Un balun de courant au dipôle, un choke en ligne et un unun 49:1 associé à un choke pour une EFHW.](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/Antennes/balun-choke-mode-commun/montages.png)

- **Pour mon dipôle**, la référence EAntenna WiMo `11369.1_1.5K` est donnée pour un balun de courant 1:1, avec une plage annoncée de 1,8 à 54 MHz. Cette plage inclut les bandes 60 m et 6 m. Pour connaître l’efficacité du choke à une fréquence donnée, il faut son impédance de mode commun à cette fréquence. [Fiche EAntenna chez WiMo](https://www.wimo.com/de/11369-1-1-5k)
- **Sur le coax**, le choke de ligne peut limiter la HF qui atteint le shack. Il reste du câble entre l’antenne et le choke, d’où l’intérêt d’un essai au point d’alimentation quand on veut limiter le courant de gaine dès le départ. [G3TXQ — *Common-Mode Chokes*](https://gm3sek.com/wp-content/uploads/2019/01/G3TXQ-RC.pdf) · [Choke EAntenna à deux SO‑239](https://www.wimo.com/en/11369-choke)
- **Sur mon EFHW**, le Chokit « hybride » combine un unun 49:1 et un choke. Le fil alimenté en bout et le contrepoids forment un montage asymétrique. Sur un transformateur idéal, une charge résistive de 2 450 Ω devient 50 Ω côté coax. L’impédance réelle du fil varie avec la fréquence et l’installation. Le contrepoids fournit un chemin au courant de retour, qui peut aussi se répartir sur l’extérieur du coax selon le montage. [F8AFC — description et photos des modèles hybrides](https://f8afc.wordpress.com/hybrid-baluns-ununs/)

### À quoi servirait un balun de tension 1:1 suivi d’un choke ?

C’est aussi un montage publié sous le nom de **balun hybride**. En sortie d’une boîte d’accord, il peut améliorer l’équilibre des courants avec certaines charges de forte impédance. Andrew Roos (ZS1AN) décrit le circuit dans *QEX* et précise qu’un balun de tension 1:1 convient à cette topologie. Pour un dipôle proche de 50 Ω, je commencerais par un bon choke 1:1 au point d’alimentation et je regarderais ce qu’il reste comme courant de gaine. Dans le catalogue Chokit, les hybrides baluns présentés combinent un balun **de courant** et un choke. [Andrew Roos, ZS1AN — *A Better Antenna-Tuner Balun*](https://www.arrl.org/files/file/Technology/tis/info/pdf/QEX_Sep_2005_p29-34.pdf#page=4) · [Catalogue des hybrides F8AFC](https://f8afc.wordpress.com/hybrid-baluns-ununs/)

{{< figure src="https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/Antennes/balun-choke-mode-commun/balun-maison.jpg" width="248" height="275" alt="Balun 1:1 de fabrication artisanale" caption="Exemple de balun 1:1 fait maison, photo de Ssd, domaine public." attr="Wikimedia Commons" attrlink="https://commons.wikimedia.org/wiki/File:Homemade_balun.jpg" >}}

## Air ou ferrite ? Ce qu’on mesure sur le banc

Un choke en coax enroulé à l’air peut être efficace sur certaines fréquences. Son impédance est souvent surtout réactive hors du voisinage de sa résonance. Si cette réactance compense celle du trajet de mode commun, le courant peut même augmenter. Avec une ferrite et un bobinage choisis pour les bandes visées, on peut obtenir une impédance élevée et surtout résistive sur une plage plus large. Le critère est la **courbe de R et de X** en fonction de la fréquence, où R est la résistance et X la réactance. Une bobine à air se juge donc sur la fréquence visée, en HF comme en VHF ou UHF. [G3TXQ — mesures sur chokes à air et à ferrite](https://gm3sek.com/wp-content/uploads/2019/01/G3TXQ-RC.pdf)

{{< figure src="https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/Antennes/balun-choke-mode-commun/ferrites.jpg" alt="Plusieurs tores et ferrites à clipser photographiés côte à côte" caption="Tores et ferrites à clipser, photo d’Elgull, redimensionnée." attr="Wikimedia Commons" attrlink="https://commons.wikimedia.org/wiki/File:Ferrite_cores_different_sizes.jpg" >}}

[Licence de la photo, CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

Geoffrey se demandait si deux **3‑AB2 de 3 kW** en série permettraient de dépasser 45 dB sur toute la HF. F8AFC décrit l’AB2 comme un ensemble de chokes optimisés pour des bandes différentes. Pour deux appareils complets, je demanderais une mesure de la paire sur les bandes visées, avec les conditions de mesure, ainsi que la puissance admissible dans mon mode d’émission. Les chiffres ci-dessous illustrent le principe avec des valeurs **fictives**. [F8AFC — description des AB2](https://f8afc.wordpress.com/11-optimized-all-band-solutions/) · [PA3A — mesure pratique au NanoVNA](https://pa3a.nl/wp-content/uploads/2022/03/Measurements-With-The-NanoVNA-Part-3-Practical-measurement-of-Common-Mode-Chokes.pdf)

Dans un banc idéal à **deux ports de 50 Ω** avec le choke modélisé en série, on a **S₂₁ = 100 / (100 + R + jX)** et l’atténuation affichée ci-dessous vaut **−20 log₁₀ |S₂₁|**. Si les chokes sont proches électriquement et que couplages et chemins parasites sont négligeables, on additionne leurs **impédances complexes** avant de calculer les dB. Avec deux chokes fictifs de 2 000 Ω résistifs chacun, on passe de **26,4 dB** à **32,3 dB** sur ce banc. Le courant de mode commun sur l’antenne dépend aussi de l’impédance de son trajet réel. [PA3A — méthode de mesure des hautes impédances](https://pa3a.nl/wp-content/uploads/2022/03/Measurements-With-The-NanoVNA-Part-2-Measurement-of-high-Impedances.pdf)

## Deux calculateurs à essayer

Le premier calcul utilise **Γ = (Z − 50) / (Z + 50)**, puis **ROS = (1 + |Γ|) / (1 − |Γ|)**. Le second applique le modèle du banc décrit plus haut.

{{< balun-calculators >}}

Pour prolonger les calculs, [Ampleon](https://www.ampleon.com/support/rf-design-tools/vswr-calculator.html) convertit ROS, coefficient de réflexion et pertes par désadaptation. [RFpad](https://rfconsult.uk/rfpad/) convertit une impédance complexe en coefficient de réflexion et permet d’explorer des réseaux d’adaptation.

## Le vrai du faux au shack

| Affirmation | Verdict |
| --- | --- |
| « Le ROS est à 1:1, donc la gaine ne rayonne pas. » | **Faux.** Le ROS renseigne sur l’adaptation au point de mesure. Pour vérifier le courant sur la gaine, on peut comparer les mesures avec une sonde de courant RF autour du coax entier, à puissance et position identiques. |
| « 1:1 indique que c’est un balun de courant. » | **Faux.** Le rapport indique la transformation d’impédance nominale. Le type se lit dans le schéma ou la fiche. |
| « Un choke au dipôle et un autre à l’entrée du shack ont le même effet. » | **Ça dépend du trajet.** Le premier freine le courant de gaine au point d’alim. Le second agit là où le câble entre dans le shack. On peut comparer les deux emplacements à l’aide de la sonde. |
| « Deux chokes de 30 dB donnent forcément 60 dB. » | **Faux pour deux impédances en série sur le même banc.** On additionne les impédances complexes, puis on calcule le résultat avec la source et la charge du banc. |
| « Un choke remplace une terre de protection. » | **Faux.** La protection électrique, la protection foudre et le traitement des courants RF répondent à des fonctions différentes. La terre de protection doit rester continue. |

[G3TXQ — sonde de courant RF à pince](https://g3txq.wordpress.com/milliwatt-meter/) · [PA3A — mesure au NanoVNA](https://pa3a.nl/wp-content/uploads/2022/03/Measurements-With-The-NanoVNA-Part-3-Practical-measurement-of-Common-Mode-Chokes.pdf) · [ARRL — les fonctions de la terre](https://www.arrl.org/grounding)

Chez moi, les lampes tactiles des enfants s’allumaient parfois quand j’émettais en HF sur 80 ou 160 m. Après l’installation du Chokit hybride, le phénomène a presque disparu. C’est une observation sur mon installation. Pour savoir ce qui change chez soi, je commencerais par le choke au point d’alimentation et je comparerais bande par bande avant d’essayer un autre emplacement ou un filtre secteur.

Merci à Geoffrey F4FVI pour les questions. 73 de F4EGM.
