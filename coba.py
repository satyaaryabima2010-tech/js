import random
import time
import os

# Fungsi untuk membersihkan layar (untuk efek lebih dramatis)
def clear_screen():
    os.system('cls' if os.name == 'nt' else 'clear')

# Karakter yang akan digunakan untuk simulasi "hacker"
chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/\\"

# Fungsi utama untuk simulasi tampilan hacker
def hacker_simulation():
    print("Simulasi Hacker Mode - Tekan Ctrl+C untuk berhenti\n")
    time.sleep(2)
    
    while True:
        # Generate baris acak dengan panjang acak
        line = ''.join(random.choice(chars) for _ in range(random.randint(50, 100)))
        print(line)
        
        # Delay kecil untuk efek scrolling cepat
        time.sleep(0.1)
        
        # Opsional: Bersihkan layar setiap beberapa baris untuk efek lebih intens
        if random.random() < 0.05:  # 5% chance setiap baris
            clear_screen()
            print("Hacker Mode Active...\n")

# Jalankan simulasi
try:
    hacker_simulation()
except KeyboardInterrupt:
    print("\nSimulasi dihentikan. Terima kasih!")