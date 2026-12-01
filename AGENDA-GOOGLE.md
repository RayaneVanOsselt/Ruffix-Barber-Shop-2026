# Synchronisation Réservations → Google Agenda

Chaque réservation de ta feuille **Reservations** est automatiquement créée
dans un **calendrier Google Agenda dédié** — que tu peux partager et consulter
sur tous tes appareils. Modifs et annulations sont répercutées toutes seules,
**sans doublon**.

> Tout est déjà codé dans [`google-apps-script/Code.gs`](google-apps-script/Code.gs)
> (le backend des réservations). Il n'y a rien à programmer — juste à installer.

---

## Ce que ça fait

| Dans la feuille… | …dans Google Agenda |
|---|---|
| Nouvelle demande (statut **« En attente de confirmation »**) | ⏳ **Aucun** événement (en attente de ta validation) |
| Tu passes le statut à **`Confirmé`** | ✅ Événement **créé** |
| Tu modifies l'heure / la date / le service (rendez-vous confirmé) | 🔄 Événement **mis à jour** |
| Statut repassé à **`En attente`**, **`Annulé`** ou **`Refusé`** | 🗑️ Événement **supprimé** |

> 🔑 **Un événement n'apparaît dans l'agenda que si le statut est exactement
> « Confirmé » (ou « Validé »).** Tant qu'une demande est « En attente de
> confirmation », rien n'est ajouté au calendrier.

- **Titre** de l'événement : `Prénom Nom – Service`
- **Description** : client, service, date, heure début → fin, durée, téléphone,
  e-mail, notes, statut.
- **Heure de fin** calculée automatiquement à partir de la durée du service.

Le script ajoute 3 colonnes à ta feuille (créées toutes seules) :
`K = Notes`, `L = ID Agenda`, `M = Sync`.
👉 **Ne touche pas aux colonnes L et M** : ce sont elles qui relient chaque
réservation à son événement (pour le retrouver, le modifier ou le supprimer).
Depuis la **version 9** du script, même si elles sont abîmées (lignes recopiées,
événements effacés à la main, agenda recréé…), la synchro se répare toute seule
au passage suivant.

---

## Installation (une seule fois, ~3 min)

1. Ouvre le Google Sheet des **réservations** → **Extensions → Apps Script**.
2. Remplace le contenu par la dernière version de
   [`google-apps-script/Code.gs`](google-apps-script/Code.gs) → 💾 **Enregistrer**.
3. **Recharge l'onglet du Google Sheet** (F5). Un nouveau menu apparaît :
   **« Rufix Agenda »**.
4. Menu **Rufix Agenda → « 1) Installer la synchro auto »**.
5. Google demande une autorisation (accès à l'Agenda + au Sheet) → **Autoriser**
   avec ton compte. Relance l'étape 4 si besoin après l'autorisation.

C'est fini. Au premier lancement, le script :
- crée le calendrier **« Rufix Barber — Réservations »** ;
- installe 2 déclencheurs automatiques :
  - **à chaque modification** de la feuille → synchro immédiate ;
  - **toutes les 5 minutes** → filet de sécurité (recrée un événement effacé par erreur,
    rattrape un changement manqué). *Pas plus souvent : un compte Google gratuit n'a droit
    qu'à 90 min de déclencheurs par jour ; au-delà, toute la synchro s'arrête jusqu'au lendemain.*
- synchronise tout de suite les réservations déjà présentes.

### Redéployer le web app (indispensable après chaque mise à jour du code)

Le site parle au script via le **web app**. Après avoir collé un nouveau code,
il faut **redéployer** pour que le site utilise la nouvelle version (sécurité du
formulaire comprise) :
**Déployer → Gérer les déploiements → ✏️ → Version : Nouvelle version → Déployer**.
L'URL `/exec` reste la même : rien à changer dans `js/config.js`.

Vérification : ouvre l'URL `/exec` dans ton navigateur → tu dois lire `"version":9`.

---

## 🩺 Si les rendez-vous ne s'affichent pas dans l'Agenda

1. Menu **Rufix Agenda → 🩺 Diagnostic**. Il affiche, sans rien modifier :
   l'onglet trouvé, le nombre de RDV « Confirmé », l'agenda utilisé (nom + ID),
   le nombre d'événements présents, les déclencheurs installés et le résultat
   (ou l'erreur) de la dernière synchro.
2. Menu **Rufix Agenda → 🛠️ Réparer l'agenda** : resynchronise tout de force
   (recrée les événements manquants, corrige ceux qui ne correspondent plus,
   retire les doublons). Les événements passés et ceux que tu as ajoutés à la
   main ne sont jamais touchés.
3. Dans Google Agenda, vérifie que **« Rufix Barber — Réservations »** est bien
   coché dans « Mes agendas ». Si le Diagnostic signale **plusieurs agendas du
   même nom**, compare l'ID affiché avec celui de *Paramètres de l'agenda →
   Intégrer l'agenda → ID de l'agenda*, et n'affiche que le bon.

---

## Partager le calendrier

Dans **Google Agenda** (calendar.google.com), à gauche, survole
**« Rufix Barber — Réservations »** → **⋮ → Paramètres et partage** :

- **Partager avec des personnes précises** → ajoute une adresse e-mail et choisis
  le droit : *Voir tous les détails* (lecture) ou *Apporter des modifications*.
- Le calendrier est aussi disponible dans l'app Google Agenda sur **ton téléphone**
  (coche-le dans la liste des agendas).

---

## Bon à savoir

- **Aucun doublon** : chaque ligne garde l'ID de son événement (colonne L). Le
  script met à jour l'événement existant au lieu d'en recréer un.
- **Annulation** : passe le **Statut** de la ligne à `Annulé` (ou `Refusé`) →
  l'événement disparaît de l'agenda. Supprimer la ligne entière retire aussi
  l'événement **s'il est à venir** (les RDV passés restent comme historique),
  mais le statut `Annulé` reste préférable : il garde une trace.
- **Saisie à la main** : la date peut s'écrire `2026-12-05` ou `5/12/2026`,
  l'heure `19:00`, `19h00` ou `19h`.
- **Sécurité** : rien n'est exposé publiquement ; la synchro tourne sous ton
  compte Google. Si l'agenda est momentanément indisponible, l'enregistrement
  de la réservation n'est jamais bloqué.
- **Menu → « 2) Synchroniser maintenant »** : force une resynchro à la demande.
- **E-mail de confirmation** : il n'est envoyé que pour un RDV **à venir**. Une
  ligne « Confirmé » dont le RDV est déjà passé n'envoie rien au client.
