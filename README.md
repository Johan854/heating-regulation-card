# Heating Regulation Card

Carte Lovelace pour piloter la régulation **gainable + poêle à granulés** du package
`chauffage_gainable_poele.yaml` : consignes, bascule en nuit réduite, horaires du poêle
et pseudo loi d'eau du gainable.

Style verre, thème clair/sombre automatique, nuance de couleur au choix, éditeur visuel, en français.

![Aperçu sombre](images/apercu-sombre.png)
![Aperçu clair](images/apercu-clair.png)

## Onglets
- **Consignes** : consigne jour, nuit réduite, max avec le poêle.
- **Nuit** : seuils de bascule (extérieur, dégivrages, soufflage), conditions en direct
  (vert = remplie) et courbe puissance / soufflage avec les dégivrages repérés.
- **Poêle** : mode hiver, heures d'arrêt et de marche, seuil extérieur, seuil de maintien PAC.
- **Loi d'eau** : courbe de compensation selon l'extérieur, point de fonctionnement actuel,
  aperçu en direct pendant le réglage.

Les tuiles du haut ouvrent la fiche de l'entité au clic.

## Installation (HACS)
1. HACS → ⋮ → Dépôts personnalisés → `https://github.com/Johan854/heating-regulation-card`, type *Dashboard*.
2. Installer, puis recharger le navigateur.

## Configuration
```yaml
type: custom:heating-regulation-card
title: Régulation chauffage
hue: 200            # nuance de couleur (0-360)
default_tab: nuit   # consignes | nuit | poele | loi
show_history: true
history_hours: 12
# entities:         # facultatif, pour remplacer les entités par défaut
#   ext: sensor.station_meteo_probe_temperature
```

Les entités par défaut sont celles créées par le package `chauffage_gainable_poele.yaml`.
