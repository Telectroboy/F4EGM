---
title: "Azimut 08, que gagne-t-on en montant l’antenne de cinq mètres ?"
date: 2026-12-19T15:45:00+01:00
draft: false
author: "F4EGM"
slug: "azimut-08"
description: "J’ai créé Azimut 08 pour visualiser les antennes de chaque QTH en 3D, voir les obstacles et préparer mes essais vers les relais et les satellites. L’accès reste limité pendant le développement."
summary: "J’entends souvent RS-44, mais on m’entend beaucoup plus rarement. De cette question est né Azimut 08. Premier essai dans les Ardennes, avec une X300 à 7 puis 12 m et un relais à 67,5 km."
tags: ["Azimut 08", "Antennes", "Ardennes", "RS-44", "Relais", "RadioCommander"]
cover:
  image: "https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/Logiciels/azimut-08/azimut-08.png"
  alt: "Vue 3D d’Azimut 08 avec le diagramme de la X300 et les trajectoires des satellites au-dessus de Rethel"
  hiddenInSingle: true
---

J’entends **RS-44** pendant une bonne partie de ses passages. Quand je lance appel, les réponses sont beaucoup plus rares. J’ai fini par me demander ce que le satellite voyait de mon antenne au moment où l’on m’entendait.

Ma X510N est à environ 7 m du sol, un mètre au-dessus de la gouttière. Vers l’ouest, il reste le toit. Au nord, il y a les arbres et la colline. Avant de déplacer l’antenne au faîtage, j’avais envie de voir quels secteurs j’allais réellement dégager.

C’est comme ça qu’est né **Azimut 08**, à partir de la vue 3D que j’avais commencée dans RadioCommander. J’aimerais que les OM des Ardennes puissent à leur tour y décrire leurs aériens et essayer différentes implantations.

> **Azimut 08 est encore en cours de création et de développement. L’accès est réservé aux essais et n’est pas encore ouvert à tous.**

{{< figure src="https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/Logiciels/azimut-08/azimut-08.png" alt="Au-dessus du relief de Rethel, un maillage bleu dessine les lobes de la X300 et les trajectoires colorées traversent le ciel" caption="Sur la version d’essai, j’ai placé une X300 virtuelle à Rethel. On distingue RS-44 près de l’horizon et les lobes de l’antenne en bleu. Relief et orthophoto © IGN, LiDAR HD et BD ORTHO®." >}}

En dézoomant, je retrouve les relais dans un rayon de 300 km autour de F5ZCE. Je peux aussi suivre les stations mobiles qui transmettent leur position en APRS dans les 100 km autour de ce même relais. En revenant sur le QTH, je passe de la carte routière à la photo aérienne pour choisir le bon pignon ou repérer un arbre.

## De 7 à 12 m vers le relais de Saint-Gobain

Pour un premier essai facile à reproduire, j’ai choisi le QTH de Rethel et le relais **F1ZFS**, à **67,5 km** dans l’azimut **277°**. J’ai placé une Diamond X300 virtuelle sur la carte, sans la déplacer entre les deux essais. Je n’ai changé que la hauteur de son support au-dessus du sol.

Sur la fréquence d’entrée du relais, **145,075 MHz**, voici ce que donne la simulation.

| Hauteur | Trajet direct | Perte par diffraction |
|---|---|---:|
| 7 m | Masqué | 29,6 dB |
| 12 m | Masqué | 22,4 dB |

{{< figure src="https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/Logiciels/azimut-08/profil-f1zfs.png" alt="Profil de Rethel à Saint-Gobain, avec une crête qui dépasse la ligne bleue vers le vingt-septième kilomètre" caption="Coupe à 12 m. Le trait blanc suit le terrain. Le trait bleu relie les antennes et la bande bleutée délimite la première zone de Fresnel. Données IGN et Copernicus." >}}

Le point rouge, à environ **27 km** du départ, explique pourquoi les cinq mètres supplémentaires ne suffisent pas à dégager le trajet. Le relief dépasse toujours l’axe de la liaison. Pourtant, le modèle estime que je perds **7,2 dB de moins par diffraction**.

C’est ce qui m’intéresse dans cette coupe. Si je m’étais contenté de regarder si le relais était à vue, j’aurais obtenu deux fois la même réponse. Il reste à faire l’essai sur l’air. L’altitude de l’antenne du relais est estimée à 240 m et les petits obstacles lointains peuvent échapper au modèle de terrain. Les 7,2 dB sont un résultat de calcul. Je ne les ai pas mesurés au récepteur.

## Et quand le correspondant se déplace dans le ciel ?

Pour un satellite, la direction change tout au long du passage. Je peux lever le regard dans la vue 3D, suivre sa trajectoire et cliquer sur son indicatif pour retrouver ses fréquences, son mode et les portions du prochain passage qui devraient être dégagées depuis le QTH.

{{< figure src="https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/Logiciels/azimut-08/diagramme-x300.png" alt="Diagramme de la X300 à 145,5 MHz avec une bande sombre vers 35 degrés de site et le profil irrégulier des obstacles en orange" caption="X300 à 12 m, sur 145,5 MHz. L’azimut se lit de gauche à droite, du nord au nord en passant par l’est, le sud et l’ouest. En hauteur, on va de l’horizon au zénith." >}}

Sur cette simulation, le creux vers **35° de site** se trouve bien au-dessus du contour orange des obstacles. Même quand le satellite est largement dégagé, il peut donc traverser une zone où l’antenne rayonne moins. Pour comparer la X300 et la X510N, je peux garder le même support et la même fréquence, puis changer de modèle. Les diagrammes de ces deux verticales restent des approximations.

Pour **QO-100**, la parabole virtuelle pointe automatiquement vers le satellite depuis le QTH choisi. Je peux donc vérifier ce qui se trouve dans cette direction avant de sortir le matériel. Une fois la parabole montée, je passe au [réglage fin à l’oreille avec OpenWebRX+](/posts/satellites/qo-100-pointage-openwebrx/).

## Retrouver les antennes de chaque QTH

Un seul point sur la carte ne suffit pas pour décrire une installation. La verticale peut être sur un pignon, la directive sur un mât au fond du jardin et l’EFHW tendue entre deux arbres. Je veux pouvoir revenir sur chacune sans reprendre toutes les mesures.

Dans la version actuelle, voici comment j’enregistre un montage.

1. En mode **Expert**, je choisis le point de station puis **Charger le QTH**. Pour un nouveau point destiné au groupe, j’utilise **Enregistrer pour tous**.
2. Dans **Antennes du QTH**, je sélectionne **Nouvelle antenne**, puis le modèle du catalogue.
3. Je clique sur **Placer sur la carte**, puis sur le support. J’affine les distances vers l’est et le nord et je renseigne la hauteur **au-dessus du sol**. Pour un fil, je choisis l’extrémité à déplacer dans **Couches → Ancrage à placer**.
4. Je donne un nom au montage, par exemple « X300 au faîtage », puis je clique sur **Enregistrer l’antenne**.

{{< figure src="https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/Logiciels/azimut-08/antennes-du-qth.png" width="510" alt="Fiche de la X300 au faîtage sur un QTH de démonstration, à trois mètres à l’ouest, quatre mètres au nord et douze mètres au-dessus du sol" caption="En rappelant la fiche, je retrouve le support à 3 m à l’ouest et 4 m au nord du point de référence. Une valeur négative dans le champ Est correspond à l’ouest." >}}

Je peux ensuite rappeler une fiche, la corriger avec **Mettre à jour l’antenne**, ou repartir de **Nouvelle antenne** pour garder les deux variantes. La vue affiche un montage à la fois.

Un point conservé uniquement dans **Mes points** reste dans le navigateur. Les fiches d’antennes sont associées aux **QTH partagés**. Les autres membres autorisés peuvent voir la position et modifier les montages. Pensez donc à demander l’accord de l’OM avant de partager l’emplacement de ses antennes.

Pour RS-44, j’aimerais maintenant rapprocher les heures de mes appels, les retours des correspondants et la position du satellite sur ce diagramme. Est-ce que les correspondants me répondent surtout quand il passe au-dessus du toit, ou quand il traverse un lobe favorable de la verticale ?

73 de F4EGM
