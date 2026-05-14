import urllib.request
import os

urls = {
    'kanyakumari.jpg': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Thiruvalluvar_Statue%2C_Kanyakumari.jpg/800px-Thiruvalluvar_Statue%2C_Kanyakumari.jpg',
    'coimbatore.jpg': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Marudamalai_Temple.jpg/800px-Marudamalai_Temple.jpg',
    'nilgiris.jpg': 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Tea_Gardens_of_Munnar.jpg/800px-Tea_Gardens_of_Munnar.jpg',
    'chennai.jpg': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Chennai_Central_Railway_Station_from_top.jpg/800px-Chennai_Central_Railway_Station_from_top.jpg',
    'dharapuram.jpg': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Tiruppur_City_Aerial_View.jpg/800px-Tiruppur_City_Aerial_View.jpg',
    'namakkal.jpg': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Namakkal_Fort.jpg/800px-Namakkal_Fort.jpg',
    'salem.jpg': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/1008_Shiva_Temple_Salem.jpg/800px-1008_Shiva_Temple_Salem.jpg',
    'erode.jpg': 'https://t3.ftcdn.net/jpg/04/79/11/48/360_F_479114881_yLh9J9B9n3M5nS1gH8X9O5m0M1gH5E4.jpg' # Erode backup
}

base_path = r"C:\Users\user\OneDrive\Pictures\IEEE\frontend\public\locations"
os.makedirs(base_path, exist_ok=True)

for name, url in urls.items():
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            with open(os.path.join(base_path, name), 'wb') as out_file:
                out_file.write(response.read())
        print(f"Downloaded {name}")
    except Exception as e:
        print(f"Failed to download {name}: {e}")
