import time

def is_prime(n):
    """Vérifie si un nombre est premier (Calcul intensif)."""
    if n < 2:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True

def run_sequential(limit):
    """Exécute la recherche de nombres premiers de manière séquentielle."""
    print(f"Démarrage séquentiel pour une limite de {limit}...")
    start_time = time.time()
    primes = [is_prime(n) for n in range(limit)]
    end_time = time.time()
    duration = end_time - start_time
    print(f"Terminé en {duration:.4f} secondes.")
    return duration

if __name__ == "__main__":
    run_sequential(2000000)
