---
title: "QO-100 : régler la parabole à l’oreille avec OpenWebRX+ et un téléphone"
date: 2026-12-19T15:00:00+01:00
draft: false
slug: "qo-100-pointage-openwebrx"
description: "Une aiguille, un repère et un son qui monte avec le signal. Voici comment j’utilise les trois balises de QO-100 pour affiner le pointage de ma parabole depuis un téléphone."
summary: "Comment trouver le meilleur réglage de la parabole quand on a les deux mains occupées et que le récepteur est dans le shack ? J’ai ajouté un cadran sonore au projet d’AFC pour OpenWebRX+."
tags: ["satellite", "QO-100", "OpenWebRX", "FT8", "parabole"]
cover:
  image: "https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/satellites/qo-100-pointage-openwebrx/cadran.png"
  alt: "Aiguille du cadran QO-100 en échelle fine"
  hiddenInSingle: true
---

Quand on desserre légèrement la fixation de la parabole, on a vite les deux mains occupées. Et l’écran d’OpenWebRX+ est resté dans le shack… Pour savoir si je tourne du bon côté, j’ai ajouté un **cadran sonore** à mon projet de correction automatique de fréquence pour QO-100.

Il suffit d’ouvrir une page sur le téléphone. Plus le signal des balises ressort du bruit, plus le son devient aigu. Je peux donc garder les yeux sur la fixation et écouter ce qui se passe.

## Une aiguille et deux repères

{{< figure src="https://raw.githubusercontent.com/Telectroboy/F4EGM/master/medias/posts/satellites/qo-100-pointage-openwebrx/pointage.png" width="350" alt="Cadran mobile QO-100 affichant 1,65 dB, une référence de 1,60 dB et un maximum de 1,85 dB" caption="Capture en réception réelle. Le triangle orange garde en mémoire le meilleur niveau depuis la prise de référence." >}}

Sur cette capture, j’ai fixé la référence à **1,60 dB**. L’aiguille indique **1,65 dB**, soit **+0,05 dB**. Le triangle orange est resté à **1,85 dB**. Faut-il absolument retrouver cette valeur ?

La courbe des 30 dernières secondes donne un indice. Le niveau fluctue même sans toucher à la parabole. Un pic isolé peut donc faire croire à une amélioration. Je préfère revenir à la position précédente et vérifier que le gain se reproduit dans les deux sens. Les deux décimales facilitent la comparaison, sans prétendre à une précision au centième de dB.

## Comment je cherche le maximum

La parabole doit déjà être dégrossie et les balises reçues. Le cadran sert au réglage fin.

1. J’attends que l’AFC soit verrouillée. Je choisis le lissage de **3 secondes**, puis je touche **Fixer la référence** et j’active le son.
2. Je déplace très légèrement la parabole en azimut et je m’arrête. Je laisse passer les trois secondes du lissage avant de juger le résultat. Si le son descend, je reviens au repère et j’essaie de l’autre côté.
3. Quand j’ai trouvé le meilleur azimut, je reprends une référence et je procède de même en élévation.
4. Pour finir, je passe en **échelle fine**, qui couvre ±0,50 dB autour du repère, et je choisis le lissage de **7 secondes**. Je vérifie une dernière fois après avoir resserré les fixations.

Une astuce si le sommet est difficile à distinguer à l’oreille : repérer de chaque côté les deux positions qui donnent la même petite baisse de niveau, puis essayer à mi-chemin.

## Pourquoi utiliser trois balises ?

À l’origine, je voulais surtout éviter que la dérive de la chaîne de réception me promène sur la bande pendant un décodage FT8. Sur ma clé RTL-SDR, le logiciel suit les deux balises CW et la balise centrale BPSK. Il corrige la fréquence du flux IQ avant la cascade et les démodulateurs d’OpenWebRX+.

Le pointage profite de cette stabilisation. Les balises restent aux endroits attendus dans le spectre et le cadran peut mesurer leur **niveau**. Il compare la puissance reçue dans les zones des trois balises au bruit mesuré juste à côté. Il limite aussi le poids de la balise la plus forte pour qu’un seul pic influence moins l’aiguille.

La lecture est relative au bruit de fond. Elle sert à comparer deux positions avec les mêmes réglages de réception. Si l’AFC perd le verrouillage et passe en maintien, la mesure se suspend et le son se coupe.

## L’installer à la station

Le petit serveur Node.js tourne sur la machine qui héberge OpenWebRX+. Il lit le spectre par WebSocket et envoie uniquement les mesures au téléphone. Plusieurs écrans peuvent partager la même connexion de réception. Elle se ferme trois secondes après le départ du dernier écran.

J’ai mis en ligne [le code de l’AFC et du cadran](https://github.com/Telectroboy/qo100-afc) ainsi que [la procédure d’installation sous Debian](https://github.com/Telectroboy/qo100-afc/tree/main/pointage). Le guide précise les réglages du profil, le démarrage automatique et l’accès par Wi-Fi ou VPN privé.

Sur l’iPhone, j’ouvre la page dans Safari puis je choisis **Partager → Sur l’écran d’accueil**. Le cadran est alors à portée de main pour le prochain réglage.

73 de F4EGM
