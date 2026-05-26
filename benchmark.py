import json
import multiprocessing
from sequential import run_sequential
from parallel import run_parallel

def main():
    LIMIT = 2000000 # Ajusté pour un temps de calcul significatif
    print("=== Lancement du Benchmark de Parallélisme ===")
    
    # 1. Exécution Séquentielle
    seq_time = run_sequential(LIMIT)
    
    # 2. Exécution Parallèle
    par_time, cores = run_parallel(LIMIT)
    
    # 3. Calculs
    speedup = seq_time / par_time
    efficiency = (speedup / cores) * 100
    
    results = {
        "limit": LIMIT,
        "cores": cores,
        "sequential_time": round(seq_time, 4),
        "parallel_time": round(par_time, 4),
        "speedup": round(speedup, 2),
        "efficiency": round(efficiency, 2),
        "timestamp": json.dumps(True) # Pour le frontend
    }
    
    with open("results.txt", "w") as f:
        json.dump(results, f, indent=4)
        
    print("\n=== Résultats sauvegardés dans results.txt ===")
    print(f"Speedup: x{results['speedup']}")
    print(f"Efficacité: {results['efficiency']}%")

if __name__ == "__main__":
    main()
