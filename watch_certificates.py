import os
import time
import subprocess
import sys

PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
CERT_DIR = os.path.join(PROJECT_ROOT, "certificate")
SYNC_SCRIPT = os.path.join(PROJECT_ROOT, "sync_certificates.py")

def get_dir_state(directory):
    if not os.path.exists(directory):
        return {}
    state = {}
    for entry in os.scandir(directory):
        if entry.is_file():
            state[entry.name] = entry.stat().st_mtime
    return state

def watch():
    print(f"[*] Starting Certificate Auto-Watcher...", flush=True)
    print(f"[*] Monitoring folder: {CERT_DIR}", flush=True)
    print(f"[*] Ready! Drop any PDF/Image into 'certificate' to auto-update website.", flush=True)
    
    last_state = get_dir_state(CERT_DIR)
    
    while True:
        try:
            time.sleep(2)
            current_state = get_dir_state(CERT_DIR)
            
            if current_state != last_state:
                # Find added or changed files
                added = [f for f in current_state if f not in last_state]
                modified = [f for f in current_state if f in last_state and current_state[f] != last_state[f]]
                removed = [f for f in last_state if f not in current_state]
                
                print(f"\n[EVENT] Change detected in /certificate:", flush=True)
                if added: print(f"  + Added: {added}", flush=True)
                if modified: print(f"  ~ Modified: {modified}", flush=True)
                if removed: print(f"  - Removed: {removed}", flush=True)
                
                # Small debounce wait for file copying to finish
                time.sleep(1)
                
                # Run sync
                res = subprocess.run([sys.executable, SYNC_SCRIPT], capture_output=True, text=True)
                print(res.stdout, flush=True)
                if res.stderr:
                    print(res.stderr, flush=True)
                    
                last_state = get_dir_state(CERT_DIR)
        except Exception as e:
            print(f"[ERROR in watcher] {e}", flush=True)
            time.sleep(3)

if __name__ == "__main__":
    watch()
