# Heating Regulation Card

Carte Lovelace pour piloter la régulation **gainable + poêle à granulés** du package
`chauffage_gainable_poele.yaml` : consignes, bascule en nuit réduite, horaires du poêle
et maintien de la PAC du gainable pendant le poêle.

Style verre, thème clair/sombre automatique, même bloc de nuance que les autres cartes Johan854 (nuance du thème, nuances prédéfinies ou personnalisée, intensité), éditeur visuel, en français.

![Aperçu sombre](images/apercu-sombre.png)
![Aperçu clair](images/apercu-clair.png)
![Nuance lavande](images/apercu-lavande.png)

## Onglets
- **Consignes** : consigne jour, nuit réduite, max avec le poêle, ventilation de jour.
- **Nuit** : heures de début du comptage des dégivrages (lendemain travaillé / repos-vacances),
  interrupteur « comptage actif », seuils de bascule (extérieur, dégivrages, soufflage), conditions en direct
  (vert = remplie), ventilation en nuit réduite et courbe puissance / soufflage avec les dégivrages repérés.
- **Poêle** : mode hiver, heures d'arrêt et de marche, seuil extérieur.
- **Maintien PAC** : régulation du gainable sur sa puissance quand le poêle chauffe (package v1.10) :
  barre de puissance avec la plage visée et la moyenne sur 3 min, seuils bas / haut,
  et action prévue au prochain passage. La consigne ne bouge pas au départ, puis
  ±0,5 °C toutes les 3 min selon la puissance (package v1.11 : seulement si la
  puissance instantanée confirme la moyenne).
- **Bilan** (v1.9 : les deux dernières nuits / journées terminées côte à côte, avec l'écart de consommation) : nuit précédente / en cours et journée précédente / en cours : durée, consommation
  du gainable (kWh), puissance moyenne, dégivrages, températures moyennes (extérieur avec son minimum).
  Nuit = interrupteur « comptage actif » du package à `on`, jour = le reste.
- **Répartition** : histogrammes du temps passé dans chaque plage de température et de puissance,
  pour la nuit ou la journée (en cours ou précédente).

Les tuiles du haut ouvrent la fiche de l'entité au clic.

## Vue unique « Chauffage maison » (v1.10.0)
Le fichier de cette carte fournit aussi `custom:chauffage-maison-card` : gainable (ducted-hvac-card), poêle (pellet-stove-card) et régulation réunis côte à côte dans un seul panneau, pensé pour un écran de PC (les trois colonnes passent l'une sous l'autre sous 1100 px). Les cartes gainable et poêle doivent être installées via HACS.

```yaml
type: custom:chauffage-maison-card
title: Chauffage
nuance: ardoise
ext: sensor.station_meteo_probe_temperature      # pastille Extérieur
maison: sensor.maison_air_temperature            # pastille Maison
absence: input_boolean.chauffage_absence         # bouton À domicile / Absent (confirmation par second clic)
gainable:                                        # configuration de ducted-hvac-card (false pour masquer)
  entity: climate.clim
poele:                                           # configuration de pellet-stove-card
  entity: climate.maison_2
  status_entity: sensor.maison_status
regulation:                                      # configuration de heating-regulation-card
  default_tab: consignes
```
Thème et nuance sont transmis aux trois cartes, affichées sans cadre (`embedded: true`).

Nouveautés de la régulation : pastille « Absent », curseur de relance du poêle (`input_number.poele_seuil_temp_relance`) et interrupteur d'absence dans l'onglet Poêle.

## Sommeil de jour (v1.11.0)
Onglet Poêle : interrupteur « Sommeil de jour » (`input_boolean.chauffage_sommeil_jour`), heure de marche avancée du poêle (`input_datetime.poele_heure_matin_avancee`) et seuil « le gainable force » (`input_number.poele_seuil_force_nuit`, moyenne 45 min). La pastille de mode affiche « Réduit (sommeil) » pendant un réduit de journée.

## Installation (HACS)
1. HACS → ⋮ → Dépôts personnalisés → `https://github.com/Johan854/heating-regulation-card`, type *Dashboard*.
2. Installer, puis recharger le navigateur.

## Configuration
```yaml
type: custom:heating-regulation-card
title: Régulation chauffage
theme: auto         # auto | light | dark
nuance: theme       # theme | braise | ocean | lagon | foret | lavande | framboise | ambre | ardoise | perso
# nuance_perso: [138, 99, 216]   # si nuance: perso
intensite: 1        # 0 = neutre, 1 = normal, 2 = très coloré
default_tab: nuit   # consignes | nuit | poele | pac | bilan | repart
show_history: true
history_hours: 12
# entities:         # facultatif, pour remplacer les entités par défaut
#   ext: sensor.station_meteo_probe_temperature
#   energie: sensor.clim          # compteur kWh du gainable
# bilan_temperatures:             # facultatif, températures de l'onglet Bilan
#   - entity: sensor.station_meteo_probe_temperature
#     name: Extérieur
#     min: true                   # affiche aussi le minimum
#   - entity: sensor.esp_volet_combles_temperature_soufflage_gainable
#     name: Soufflage
#     max: true                   # affiche aussi le maximum
```

Les entités par défaut sont celles créées par le package `chauffage_gainable_poele.yaml`.
