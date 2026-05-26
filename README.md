# ParallelX - Démonstration de Parallélisme Python

Ce projet est une vitrine interactive illustrant les gains de performance obtenus grâce à l'utilisation du multiprocessing en Python.

## Objectif
Comparer le temps d'exécution d'un calcul intensif (test de primalité sur 2 millions de nombres) entre une approche séquentielle (mono-cœur) et une approche parallèle (multi-cœurs).

## Structure du Projet
- `sequential.py` : Version classique utilisant un seul processeur.
- `parallel.py` : Version optimisée utilisant `multiprocessing.Pool`.
- `benchmark.py` : Script de comparaison qui génère les données réelles.
- `results.txt` : Fichier de données généré par le benchmark.
- `index.html` : Interface web de visualisation (Cyberpunk Style).

## Installation et Lancement

### 1. Prérequis
- Python 3.x installé sur votre système.

### 2. Exécution du Benchmark
Ouvrez un terminal dans le dossier du projet et lancez :
```bash
python3 benchmark.py
```
Cela exécutera les deux versions et créera le fichier `results.txt` avec les mesures de performance de votre propre machine.

### 3. Visualisation
Ouvrez simplement le fichier `index.html` dans votre navigateur Web préféré.
*Note : Si les résultats ne s'affichent pas (certains navigateurs bloquent la lecture de fichiers locaux via JS), les données de secours intégrées s'afficheront automatiquement.*

## Concepts Démontrés
- **Speedup** : Le facteur par lequel l'exécution est accélérée.
- **Efficacité** : Le pourcentage d'utilisation optimale des ressources processeur.
- **Multiprocessing** : Utilisation de processus séparés pour contourner le Global Interpreter Lock (GIL) de Python pour les tâches CPU-bound.

---
Projet réalisé dans le cadre d'une démonstration d'ingénierie logicielle.
