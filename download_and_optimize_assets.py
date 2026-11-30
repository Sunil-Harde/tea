import os
import io
import urllib.request
import shutil
from PIL import Image

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), 'frontend', 'public', 'images'))

HEADERS = {
    'User-Agent': 'TirangaStoreBot/1.0 (https://tirangatea.com; info@tirangatea.com)'
}

def center_crop_and_resize(img, target_w, target_h):
    orig_w, orig_h = img.size
    target_ratio = target_w / target_h
    orig_ratio = orig_w / orig_h

    if orig_ratio > target_ratio:
        # Crop width
        new_w = int(orig_h * target_ratio)
        left = (orig_w - new_w) // 2
        img_cropped = img.crop((left, 0, left + new_w, orig_h))
    else:
        # Crop height
        new_h = int(orig_w / target_ratio)
        top = (orig_h - new_h) // 2
        img_cropped = img.crop((0, top, orig_w, top + new_h))

    return img_cropped.resize((target_w, target_h), Image.Resampling.LANCZOS)

def fetch_image(url):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = resp.read()
        img = Image.open(io.BytesIO(data))
        if img.mode in ('RGBA', 'LA', 'P'):
            # Convert to RGB with white background
            background = Image.new('RGB', img.size, (255, 255, 255))
            if img.mode == 'P':
                img = img.convert('RGBA')
            background.paste(img, mask=img.split()[-1] if img.mode == 'RGBA' else None)
            return background
        elif img.mode != 'RGB':
            return img.convert('RGB')
        return img

def save_webp(img, path, quality=90):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, 'WEBP', quality=quality, method=6)
    print(f"Saved: {os.path.relpath(path, BASE_DIR)} ({os.path.getsize(path)//1024} KB)")

# Product definitions and sources
PRODUCTS = {
    'sprouts-bhel': {
        'main': 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Sprouted_Moong_Salad.JPG',
        'gallery-1': 'https://upload.wikimedia.org/wikipedia/commons/0/09/Sprout_Chaat.jpg',
        'gallery-2': 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Sprouts_salad.jpg',
        'gallery-3': 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Sprouts_Salad_with_Corn.JPG',
    },
    'peanuts-jaggery-laddu': {
        'main': 'https://upload.wikimedia.org/wikipedia/commons/9/95/Groundnut_ladoo.JPG',
        'gallery-1': 'https://upload.wikimedia.org/wikipedia/commons/2/25/Peanut_laddu.jpeg',
        'gallery-2': 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Palli_laddu-_Sri_Sai_Telangana_foods%2CHafeezpet-Telangana-DSC_0003.webp',
        'gallery-3': 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Verusenaga_pappu_unda_%28Telugu%29_or_Groundnut_balls.JPG',
    },
    'honey-green-tea': {
        'main': 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=85',
        'gallery-1': 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=1200&q=85',
        'gallery-2': 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=1200&q=85',
        'gallery-3': 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=85',
    },
    'tiranga-green-tea': {
        'main': 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&w=1200&q=85',
        'gallery-1': 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=85',
        'gallery-2': 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=1200&q=85',
        'gallery-3': 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=85',
    },
    'green-tea': {
        'main': 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=1200&q=85',
        'gallery-1': 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=1200&q=85',
        'gallery-2': 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&w=1200&q=85',
        'gallery-3': 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=85',
    },
    'lemon-green-tea': {
        'main': 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=1200&q=85',
        'gallery-1': 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=85',
        'gallery-2': 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=85',
        'gallery-3': 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=85',
    },
    'black-coffee': {
        'main': 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=85',
        'gallery-1': 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85',
        'gallery-2': 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=85',
        'gallery-3': 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=85',
    },
    'peanut-butter-sandwich': {
        'main': 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=85',
        'gallery-1': 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=1200&q=85',
        'gallery-2': 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1200&q=85',
        'gallery-3': 'https://images.unsplash.com/photo-1481070414801-51fd732d7184?auto=format&fit=crop&w=1200&q=85',
    },
    'healthy-oats': {
        'main': 'https://upload.wikimedia.org/wikipedia/commons/7/7f/Tropical_Fruit_%26_Nut_Overnight_Oats_Bowl.jpg',
        'gallery-1': 'https://upload.wikimedia.org/wikipedia/commons/b/b0/Banana_blueberry_oatmeal.jpg',
        'gallery-2': 'https://upload.wikimedia.org/wikipedia/commons/1/17/Healthy_Oatmeal_with_Berries.jpg',
        'gallery-3': 'https://upload.wikimedia.org/wikipedia/commons/6/68/Oatmeal_porridge_with_fruits.jpg',
    },
    'fresh-salad': {
        'main': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=85',
        'gallery-1': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85',
        'gallery-2': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=85',
        'gallery-3': 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=1200&q=85',
    },
}

# Hero Banner images (Only 5 products: Tiranga Green Tea, Green Tea, Honey Green Tea, Lemon Green Tea, Black Coffee)
HERO_IMAGES = {
    'tiranga-green-tea': 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&w=1600&q=90',
    'green-tea': 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=1600&q=90',
    'honey-green-tea': 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1600&q=90',
    'lemon-green-tea': 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=1600&q=90',
    'black-coffee': 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1600&q=90',
}

BANNERS = {
    'lifestyle-story': 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1600&q=95',
    'special-discount': 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1400&q=90',
    'organic-farm': 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=1400&q=90',
}

ICONS = {
    'tea': 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&w=600&q=85',
    'healthy-snacks': 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Sprouted_Moong_Salad.JPG',
    'healthy-breakfast': 'https://upload.wikimedia.org/wikipedia/commons/7/7f/Tropical_Fruit_%26_Nut_Overnight_Oats_Bowl.jpg',
    'fitness-food': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=85',
}

TESTIMONIALS = {
    'user-1': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    'user-2': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    'user-3': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
}

def main():
    print("=== STARTING ASSET DOWNLOAD & OPTIMIZATION ===")
    
    # 1. Process 10 Products
    for slug, img_urls in PRODUCTS.items():
        print(f"\nProcessing product: {slug}")
        prod_dir = os.path.join(BASE_DIR, 'products', slug)
        
        # main
        main_img = fetch_image(img_urls['main'])
        main_cropped = center_crop_and_resize(main_img, 800, 800)
        save_webp(main_cropped, os.path.join(prod_dir, 'main.webp'), quality=90)
        
        # thumbnail (from main)
        thumb = center_crop_and_resize(main_img, 300, 300)
        save_webp(thumb, os.path.join(prod_dir, 'thumbnail.webp'), quality=85)
        
        # gallery-1
        g1_img = fetch_image(img_urls['gallery-1'])
        g1_cropped = center_crop_and_resize(g1_img, 800, 800)
        save_webp(g1_cropped, os.path.join(prod_dir, 'gallery-1.webp'), quality=90)

        # gallery-2
        g2_img = fetch_image(img_urls['gallery-2'])
        g2_cropped = center_crop_and_resize(g2_img, 800, 800)
        save_webp(g2_cropped, os.path.join(prod_dir, 'gallery-2.webp'), quality=90)

        # gallery-3
        g3_img = fetch_image(img_urls['gallery-3'])
        g3_cropped = center_crop_and_resize(g3_img, 800, 800)
        save_webp(g3_cropped, os.path.join(prod_dir, 'gallery-3.webp'), quality=90)

    # Duplicate alias folders so any naming convention works flawlessly
    ALIASES = {
        'peanuts-jaggery-laddu': 'peanuts-with-jaggery-laddu',
        'peanut-butter-sandwich': 'brown-bread-peanut-butter-sandwich',
        'fresh-salad': 'fresh-healthy-salad',
    }
    for src, dst in ALIASES.items():
        src_dir = os.path.join(BASE_DIR, 'products', src)
        dst_dir = os.path.join(BASE_DIR, 'products', dst)
        if os.path.exists(src_dir):
            if os.path.exists(dst_dir):
                shutil.rmtree(dst_dir)
            shutil.copytree(src_dir, dst_dir)
            print(f"Copied alias folder {src} -> {dst}")

    # 2. Hero Images
    print("\nProcessing Hero Banners...")
    for slug, url in HERO_IMAGES.items():
        img = fetch_image(url)
        cropped = center_crop_and_resize(img, 1400, 788) # 16:9
        save_webp(cropped, os.path.join(BASE_DIR, 'hero', f'{slug}.webp'), quality=90)

    # 3. Banners
    print("\nProcessing Banners...")
    for name, url in BANNERS.items():
        img = fetch_image(url)
        cropped = center_crop_and_resize(img, 1200, 675)
        save_webp(cropped, os.path.join(BASE_DIR, 'banners', f'{name}.webp'), quality=90)

    # 4. Category Icons
    print("\nProcessing Icons...")
    for name, url in ICONS.items():
        img = fetch_image(url)
        cropped = center_crop_and_resize(img, 400, 400)
        save_webp(cropped, os.path.join(BASE_DIR, 'icons', f'{name}.webp'), quality=90)

    # 5. Testimonials
    print("\nProcessing Testimonials...")
    for name, url in TESTIMONIALS.items():
        img = fetch_image(url)
        cropped = center_crop_and_resize(img, 200, 200)
        save_webp(cropped, os.path.join(BASE_DIR, 'testimonials', f'{name}.webp'), quality=90)

    print("\n=== ALL ASSETS DOWNLOADED, OPTIMIZED & STORED LOCALLY IN public/images/ ===")

if __name__ == '__main__':
    main()
