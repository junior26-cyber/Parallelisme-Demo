import time
import multiprocessing

def is_prime(n):
    """Vérifie si un nombre est premier (Calcul intensif)."""
    if n < 2:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True

def run_parallel(limit, num_processes=None):
    """Exécute la recherche de nombres premiers en utilisant le multiprocessing."""
    if num_processes is None:
        num_processes = multiprocessing.cpu_count()
    
    print(f"Démarrage parallèle sur {num_processes} cœurs pour une limite de {limit}...")
    start_time = time.time()
    
    with multiprocessing.Pool(processes=num_processes) as pool:
        primes = pool.map(is_prime, range(limit))
        
    end_time = time.time()
    duration = end_time - start_time
    print(f"Terminé en {duration:.4f} secondes.")
    return duration, num_processes

if __name__ == "__main__":
    run_parallel(2000000)
