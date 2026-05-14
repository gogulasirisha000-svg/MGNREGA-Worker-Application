import urllib.request
import os

dest_dir = r"C:\Users\user\OneDrive\Pictures\IEEE\frontend\public\locations"

def download_picsum(seed, filename):
    url = f"https://picsum.photos/seed/{seed}/800/600"
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            with open(os.path.join(dest_dir, filename), 'wb') as out_file:
                out_file.write(response.read())
        print(f"Downloaded {filename}")
    except Exception as e:
        print(f"Failed to download {filename}: {e}")

download_picsum("salem_temple_city", "salem.jpg")
download_picsum("dharapuri_textile", "dharapuram.jpg")
