---
title: "AFC sur QO-100 — stabiliser le FT8 avec les trois balises et OpenWebRX+"
date: 2026-12-19T15:15:00+01:00
draft: false
slug: "qo-100-afc-ft8"
description: "Comment stabiliser la réception FT8 sur QO-100 avec une clé RTL-SDR et OpenWebRX+. Principe de l’AFC par balises, spectrogrammes et décodages comparés sur le même enregistrement."
summary: "Sur les mêmes onze cycles FT8, j’ai obtenu 15 décodages en accord fixe et 91 avec le suivi des balises. Voici comment fonctionne la correction et comment je l’ai mesurée."
tags: ["QO-100", "FT8", "OpenWebRX", "RTL-SDR", "AFC", "satellite"]
cover:
  image: "https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/satellites/qo-100-afc-ft8/avant-apres.png"
  alt: "La même émission FT8 en accord fixe et avec la correction par balises"
  hiddenInSingle: true
---

À 14 h 15 min 45 s UTC, la cascade montre un signal FT8 bien visible. Pourtant, le décodeur ne sort aucun message sur ce cycle. Je relance le décodage avec la correction automatique de fréquence, ou **AFC**. Cette fois, cinq messages apparaissent, dont `CQ OK1FAV JO60` à −8 dB.

J’ai donné au décodeur deux versions du **même enregistrement**. Sur les onze cycles complets de cet essai, je passe de **15 à 91 décodages**.

## Où sont passés les 21,7 Hz ?

![Spectrogrammes de l’appel CQ d’OK1FAV. Les trois motifs de synchronisation encadrés montent en fréquence dans le premier tracé et restent presque alignés dans le second.](https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/satellites/qo-100-afc-ft8/avant-apres.png)

*QO-100 le 19 décembre 2026 à 14 h 15 min 45 s UTC. Le temps se lit de gauche à droite et la fréquence audio de bas en haut. Les deux tracés utilisent les mêmes échelles.*

Les zigzags sont normaux. Le FT8 utilise huit tonalités espacées de **6,25 Hz**. Pour repérer la dérive au milieu de ces changements de note, regardez les trois cadres. Le même motif de synchronisation de sept symboles revient au début, au milieu et à la fin de l’émission. C’est une particularité bien pratique du [protocole FT8 décrit dans le manuel de WSJT-X](https://wsjt.sourceforge.io/wsjtx-doc/wsjtx-main-2.6.1.pdf#page=87).

J’ai relevé la fréquence dominante de chaque symbole, puis calculé la moyenne des sept fréquences de chaque motif. Entre le premier et le dernier cadre, le décalage atteint **+21,7 Hz en accord fixe**, soit plus de trois intervalles entre tonalités. Avec l’AFC, il reste **+0,6 Hz** sur cet appel.

Un décalage constant de quelques centaines de hertz se rattrape au cadran. Ici, la fréquence continue de bouger pendant les 12,64 secondes de l’émission. C’est ce mouvement que je cherche à supprimer.

## Le comparatif FT8 sur trois minutes

Le 19 décembre, j’ai enregistré simultanément les trois balises et la portion FT8 du transpondeur à bande étroite, à la sortie de la clé RTL-SDR, avant correction. Les trois minutes de capture contiennent **onze cycles complets de 15 secondes**. J’ai écarté les deux fractions de cycle aux extrémités.

Pour donner toutes ses chances à l’accord fixe, je l’ai **recalé au début de chaque cycle** avec la dérive médiane estimée pendant la première demi-seconde. Ensuite, il reste fixe pendant les 15 secondes. Dans l’autre copie, l’AFC suit les balises pendant toute la trame.

| Cycle UTC | Excursion estimée | Accord fixe | Avec AFC |
| --- | ---: | ---: | ---: |
| 14:15:15 | 24,8 Hz | 2 | 4 |
| 14:15:30 | 17,5 Hz | 2 | 8 |
| 14:15:45 | 34,6 Hz | 0 | 5 |
| 14:16:00 | 45,4 Hz | 0 | 9 |
| 14:16:15 | 56,0 Hz | 0 | 9 |
| 14:16:30 | 55,2 Hz | 0 | 10 |
| 14:16:45 | 33,3 Hz | 0 | 8 |
| 14:17:00 | 18,4 Hz | 5 | 14 |
| 14:17:15 | 31,9 Hz | 0 | 6 |
| 14:17:30 | 23,6 Hz | 2 | 13 |
| 14:17:45 | 9,8 Hz | 4 | 5 |
| **Total** | | **15** | **91** |

Le gain varie d’un cycle à l’autre. À 14 h 16 min 30 s, je passe de zéro à dix messages. Sur le dernier cycle, où la fréquence bouge beaucoup moins, je passe de quatre à cinq.

La colonne « excursion » indique la différence entre les fréquences extrêmes estimées sur les balises pendant chaque cycle de 15 secondes. Elle couvre donc un intervalle plus long que la comparaison entre les deux motifs de synchronisation du spectrogramme. [Télécharger le tableau des mesures (CSV)](comparatif-ft8.csv).

Les deux séries passent par la même démodulation USB, avec le cadran à **10 489,540018 MHz**, un filtrage audio de 200 à 3 000 Hz et un rééchantillonnage à 12 kHz. J’ai utilisé le décodeur `jt9` de WSJT-X 3.2.0 en mode FT8, profondeur 3, avec un répertoire de travail distinct pour chaque essai.

Ce sont des décodages par cycle. Un même appel répété sur deux cycles compte deux fois. Je ne connais pas le nombre total de messages émis sur la bande. Ces résultats décrivent donc ce passage précis, avec la dérive de ma station ce jour-là.

## Trois balises pour suivre une seule dérive

Le LNB de la parabole convertit le signal reçu vers une fréquence accessible à la clé. Si son oscillateur local se décale, l’ensemble du transpondeur se déplace dans le spectre reçu. La clé peut elle aussi contribuer à l’erreur. Les balises permettent de suivre le déplacement commun sans avoir à séparer les deux causes.

| Référence | Fréquence nominale | Rôle dans le suivi |
| --- | ---: | --- |
| CW basse | 10 489,500 MHz | Repère au bas du transpondeur |
| BPSK centrale | 10 489,750 MHz | Confirmation de la dérive |
| CW haute | 10 490,000 MHz | Repère au haut du transpondeur |

Les fréquences proviennent du [plan de bande de l’AMSAT-DL](https://amsat-dl.org/en/p4-a-nb-transponder-bandplan-and-operating-guidelines/). Sur mon profil OpenWebRX+ 1.2.133, la clé échantillonne à 1 024 000 échantillons par seconde autour de 10 489,700 MHz. Les trois balises et le trafic tiennent dans la même fenêtre. Une seule clé suffit.

### Que se passe-t-il si le LNB redémarre à froid ?

Au retour du courant, la fréquence de l’oscillateur du LNB peut être assez loin de celle qu’il avait après plusieurs heures de fonctionnement. Si le logiciel a conservé la dernière dérive, il s’en sert pour départager les candidats. Il attend toujours de retrouver les balises avant d’appliquer une nouvelle correction.

J’ai élargi la recherche de ±120 kHz à **−308 kHz jusqu’à +208 kHz** sur mon profil. Pourquoi cette différence entre le bas et le haut ? La balise centrale se trouve 50 kHz au-dessus du centre de la capture. Les balises CW sont donc à −200 et +300 kHz. Avec 512 kHz de chaque côté et 4 kHz de marge pour chaque canal, il reste davantage de place vers le bas. Près des bords, la sensibilité de la clé peut limiter la portée réelle de la recherche.

Toutes les demi-secondes, le programme cherche au moins trois des quatre raies possibles des deux balises CW. Il faut deux estimations cohérentes pour accepter la nouvelle fréquence. Si la tête se coupe alors que le serveur continue de tourner, l’AFC passe en maintien, puis relance la recherche large. Au retour du signal, elle peut se recaler directement sur les balises.

### Lire ou masquer l’indicateur

{{< figure src="https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/satellites/qo-100-afc-ft8/bouton-afc.png" width="278" alt="Bouton AFC à droite du sélecteur SAT QO-100 dans le panneau du récepteur" caption="Un clic sur AFC à droite du profil affiche ou masque l’encart. La croix le ferme aussi." >}}

Le navigateur mémorise le choix d’affichage quand le stockage local est disponible. Je peux ainsi libérer toute la cascade sur le téléphone et garder les mesures visibles sur le PC. **La correction reste active** pour tous les auditeurs.

{{< figure src="https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/satellites/qo-100-afc-ft8/rechauffement.png" width="440" alt="AFC verrouillée pendant le réchauffement estimé, avec la pente sur cinq secondes et le compteur de stabilité" >}}

Sur cette capture, l’AFC est déjà verrouillée. Le résidu vaut −0,01 Hz alors que la dérive varie encore de −8,79 Hz par seconde en moyenne sur cinq secondes. Le compteur reste donc à zéro, même si le signal corrigé est bien calé.

**Réchauffement estimé** signifie que le logiciel observe la stabilité en fréquence. Je n’ai pas de sonde de température dans la tête. Pendant cette phase, le logiciel tient compte de la pente rapide de la dérive avant d’affiner la mesure. Quand la pente sur cinq secondes reste dans ±5 Hz/s pendant 30 secondes de mesures valides, l’affichage passe à **Suivi fin FT8 · stable**. Les corrections restent espacées de 25 ms dans les deux modes.

### Retour des balises après une coupure

Pour tester une reprise difficile, j’ai décalé un enregistrement réel à +180 kHz, simulé une montée de 70 Hz/s puis inséré trois secondes de silence. Au retour du signal à −303 kHz, l’AFC a repris le verrouillage en une seconde sur cet essai.

J’ai ensuite redémarré OpenWebRX+ en laissant le LNB alimenté. La dérive mémorisée était de +3 726 Hz. Au premier verrouillage, elle atteignait +3 897 Hz. Le suivi fin s’est enclenché environ 58 secondes plus tard. Sur une minute après acquisition, les 597 contrôles combinés sont restés sous 1 Hz. Les [résultats détaillés du démarrage](https://github.com/Telectroboy/qo100-afc/blob/main/MESURES.md) incluent les vérifications par balise. Il reste à faire l’essai après refroidissement physique complet du LNB.

### Retrouver la dérive au milieu du Morse

La difficulté vient de la manipulation des balises CW. Suivre simplement le pic le plus fort peut faire sauter la correction d’une tonalité à l’autre.

Le programme extrait trois canaux à 8 000 échantillons par seconde. Chacun conserve les deux composantes du signal, I et Q, qui permettent de suivre à la fois son amplitude et sa phase. Il multiplie les signaux complexes des deux balises CW. Quand leurs décalages de modulation sont opposés, ils s’annulent dans le produit. La dérive commune, elle, est présente deux fois. Par exemple, avec une dérive de +10 Hz, le produit tourne à +20 Hz.

La balise centrale fournit un deuxième indice. En élevant au carré son signal complexe, on efface les inversions de signe de la BPSK et on retrouve également le double du décalage. Le logiciel combine les deux indications, puis affine la mesure à partir de la rotation de phase restante.

### Corriger sans faire sauter la fréquence

Toutes les 100 ms, l’AFC analyse les 500 dernières millisecondes et estime quatre points espacés de **25 ms**. Un tampon de 300 ms permet d’appliquer ces valeurs aux échantillons qui correspondent à la mesure.

Entre deux points, la fréquence de correction suit une rampe. Le logiciel intègre cette rampe pour conserver la continuité de la phase. La correction s’applique au flux IQ commun avant la cascade et les démodulateurs. Tous les auditeurs du profil en bénéficient.

Si une mesure manque, la boucle prolonge brièvement la pente estimée, pendant 200 ms au maximum. Elle conserve ensuite la dernière correction. Après une seconde de perte, la recherche large peut reprendre.

## Jusqu’où peut-on se fier à l’indicateur ?

Lors d’un essai distinct de deux minutes après verrouillage, les 1 197 mesures combinant CW et BPSK sont restées sous 1 Hz, avec une médiane absolue de **0,032 Hz**. Sur la balise centrale seule, 117 secondes sur 120 ont fourni une mesure exploitable, avec un maximum de 0,25 Hz.

En revanche, la lecture séparée des deux pics CW a donné ponctuellement jusqu’à 2,79 Hz sur des fenêtres glissantes. La manipulation Morse peut déplacer ces maxima. Ces méthodes moyennent le signal sur des durées différentes et les balises servent aussi de référence à la boucle. Je ne peux donc pas garantir une erreur instantanée inférieure à 1 Hz en permanence.

Enfin, si un seul correspondant dérive alors que les balises restent stables, l’AFC laisse sa dérive intacte. Et bien sûr, cette correction agit uniquement en réception.

## Code et installation

Le [dépôt GitHub Telectroboy/qo100-afc](https://github.com/Telectroboy/qo100-afc) contient le code Python, l’indicateur pour OpenWebRX+, la procédure d’installation et les tests. J’ai aussi publié [le détail des mesures de stabilité](https://github.com/Telectroboy/qo100-afc/blob/main/MESURES.md).

Les mêmes balises me servent à [régler la parabole à l’oreille avec un téléphone](/posts/satellites/qo-100-pointage-openwebrx/). Pour le pointage, je surveille leur niveau. Pour le FT8, je suis leur fréquence.

73 de F4EGM
