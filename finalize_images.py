import os
import shutil
import glob
import urllib.request

brain_dir = r"C:\Users\user\.gemini\antigravity\brain\e87fdf45-daf4-4243-8189-c5ce3cb70483"
dest_dir = r"C:\Users\user\OneDrive\Pictures\IEEE\frontend\public\locations"
os.makedirs(dest_dir, exist_ok=True)

# Copy AI generated images
for name in ['kanyakumari', 'nilgiris', 'chennai', 'coimbatore', 'namakkal']:
    files = glob.glob(os.path.join(brain_dir, f"{name}_*.png"))
    if files:
        latest = sorted(files)[-1]
        shutil.copy(latest, os.path.join(dest_dir, f"{name}.jpg"))
        print(f"Copied {name}.jpg from {latest}")

# Download placeholders for Salem and Dharapuram
placeholders = {
    'salem.jpg': 'https://placehold.co/800x600/556B2F/ffffff.png?text=Salem+City',
    'dharapuram.jpg': 'https://placehold.co/800x600/4B0082/ffffff.png?text=Dharapuram+Textile+Hub'
}

for name, url in placeholders.items():
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            with open(os.path.join(dest_dir, name), 'wb') as out_file:
                out_file.write(response.read())
        print(f"Downloaded placeholder for {name}")
    except Exception as e:
        print(f"Failed to download placeholder {name}: {e}")
