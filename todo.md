# Codeo — to-do

Tiré de `docs/development/progress.md` (priorités, limitations connues, vérifications manquantes) et des
placeholders encore visibles dans l'app. Une étape = une case ; on coche quand c'est fait **et vérifié**.

## 1. Priorités — accès distant (phase 6)
- [ ] Jumeler un vrai téléphone en scannant le QR code du desktop : clé du runtime épinglée au jumelage, Face ID qui reconnaît vraiment le visage, keychain et changements de réseau sur un appareil physique
- [ ] Recevoir une notification d'approbation de bout en bout sur un build de dev avec de vraies clés APNs / FCM (permission, enregistrement du token, tap → Approbations)

## 2. Fonctionnalités manquantes
- [ ] Jira comme source de tickets (remplacer le placeholder dans `Tickets.tsx` et `CreateTaskDialog.tsx`)
- [ ] Écran Plugins (phase 8, aujourd'hui un placeholder dans `Plugins.tsx`)
- [ ] Ouvrir une pull request depuis une session autonome (son worktree `codeo/session-…`)
- [ ] Nettoyer automatiquement le worktree d'une session autonome terminée
- [ ] Sauvegarder les commentaires de review en brouillon (aujourd'hui perdus si on quitte l'écran)
- [ ] Poster les commentaires de review sur la PR GitHub
- [ ] Afficher les messages des agents en markdown rendu (titres, listes, code, tableaux) au lieu du texte brut, desktop et mobile, avec des liens cliquables qui ouvrent leur cible (navigateur, fichier, PR)

## 3. Améliorations — tickets et pull requests
- [ ] Tickets : dépasser la limite de 50 issues ouvertes par repo (pagination)
- [ ] Tickets : mettre à jour les issues en direct (webhooks) au lieu de les relire à la demande
- [ ] Tickets : synchroniser le statut de la tâche vers l'issue GitHub (au-delà du `Closes #N`)
- [ ] PR : suivre le statut et les checks par webhooks plutôt que par polling toutes les 2 min
- [ ] PR : empiler les PR des lanes parallèles qui dépendent les unes des autres
- [ ] PR : merger depuis Codeo
- [ ] PR : supporter un remote autre que `origin`

## 4. Améliorations — worktrees
- [ ] Best-of-N : supprimer les worktrees des propositions perdantes une fois le gagnant choisi
- [ ] Proposer la suppression des branches locales `codeo/…` une fois leur PR mergée

## 5. Sécurité de l'accès distant
- [ ] Certificate pinning entre l'app mobile et la gateway
- [ ] Signer les messages de bout en bout (runtime ⇄ téléphone)
- [ ] Imposer Face ID côté runtime, pas seulement dans l'app
- [ ] Faire tourner plusieurs instances de gateway (rate limiters et relais partagés)

## 6. Gateway / infra
- [ ] Tester la gateway contre un vrai serveur PostgreSQL (pas seulement PGlite)
- [ ] Tester plusieurs processus de gateway sur la même base
- [ ] Signer les installeurs (secrets de signature) pour que la mise à jour automatique marche sur macOS

## 7. Providers
- [ ] Codex : brancher les approbations Codeo (le SDK n'a pas de callback de permission, voir si une alternative existe)
- [ ] Vérifier Codex dans un worktree

## 8. Vérifications manuelles dans l'app
- [ ] Barre worktree du panneau de session (création, suppression, worktree modifié → suppression forcée confirmée)
- [ ] Écran Tickets sur un vrai repo GitHub (pas seulement les données de démo)
- [ ] Polling des PR avec le vrai `gh` sur une vraie PR
- [ ] Créer une vraie PR sur GitHub depuis l'écran Review
- [ ] Badge PR sur la liste des tâches et carte « Open pull requests » de la page d'accueil, à cliquer

## 9. Design
- [ ] Ajouter la mascotte (absente de l'artefact Codeo Motion, voir `docs/design/README.md`)
