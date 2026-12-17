# DevOps — Lab 4 · Intégration continue avec GitHub Actions

[Énoncé MLIAEdu](https://mliaedu.toubkalit.com/student/courses/16/labs/421)

## Préparer et tester l’application

`index.js` expose `add` et `multiply`. Les tests du fichier `index.test.js` s’exécutent avec la commande `npm test`. Le verrou `package-lock.json` permet d’utiliser le cache npm dans Actions.

![Version de Node.js et résultats de npm test dans le terminal intégré de VS Code](captures/04-terminal.png)

`node --version` indique la version locale. `npm test` confirme les trois cas, dont la multiplication par zéro. Le workflow utilise Node.js 18, comme dans l’énoncé.

## Créer le workflow et vérifier le premier push

Le fichier [ci.yml](.github/workflows/ci.yml) est placé dans `.github/workflows/`. Le premier workflow utilisait un job Ubuntu pour récupérer le code et écrire un message de validation.

![Première exécution GitHub Actions après un push sur main](captures/01-premier-push.png)

Le [premier run](https://github.com/KOSYSH/ci-lab-nodejs/actions/runs/50127750614) confirme que GitHub a détecté le fichier et exécuté le job `build`.

## Configurer les événements et le job de test

Les événements `push` sur `main` et `pull_request` vers `main` déclenchent le job `build`. Il récupère le dépôt avec `actions/checkout@v4`, configure Node.js 18 et le cache npm avec `actions/setup-node@v4`, installe les dépendances, puis lance `npm test`. Le [push de configuration](https://github.com/KOSYSH/ci-lab-nodejs/actions/runs/50127840357) est passé.

![Exécution réussie déclenchée par la pull request](captures/02-pull-request.png)

La [PR](https://github.com/KOSYSH/ci-lab-nodejs/pull/1) ajoute le cas de multiplication par zéro. Son [run](https://github.com/KOSYSH/ci-lab-nodejs/actions/runs/50127857195) a réussi avant la fusion.

![Étapes du job build sur la pull request](captures/03-etapes-build.png)

Le [journal du job](https://github.com/KOSYSH/ci-lab-nodejs/actions/runs/50127857195/job/154566866591#step:5:1) montre la préparation de Node, l’installation et les trois tests. Les trois tests passent également sur `main` après la fusion.
