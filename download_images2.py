import urllib.request
import os
import time

urls = {
    'kanyakumari.jpg': 'https://upload.wikimedia.org/wikipedia/commons/4/47/Thiruvalluvar_Statue%2C_Kanyakumari.jpg',
    'coimbatore.jpg': 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Marudamalai_Temple.jpg',
    'nilgiris.jpg': 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Tea_Gardens_of_Munnar.jpg',
    'chennai.jpg': 'https://upload.wikimedia.org/wikipedia/commons/3/32/Chennai_Central_Railway_Station_from_top.jpg',
    'dharapuram.jpg': 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Tiruppur_City_Aerial_View.jpg',
    'namakkal.jpg': 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Namakkal_Fort.jpg',
    'salem.jpg': 'https://upload.wikimedia.org/wikipedia/commons/3/37/1008_Shiva_Temple_Salem.jpg',
}

base_path = r"C:\Users\user\OneDrive\Pictures\IEEE\frontend\public\locations"
os.makedirs(base_path, exist_ok=True)

# Bypassing thumbnails since Wikimedia has heavy restrictions on its dynamically rendered resizers
for name, url in urls.items():
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'})
        with urllib.request.urlopen(req) as response:
            with open(os.path.join(base_path, name), 'wb') as out_file:
                out_file.write(response.read())
        print(f"Downloaded {name}")
        time.sleep(2)
    except Exception as e:
        print(f"Failed to download {name}: {e}")
