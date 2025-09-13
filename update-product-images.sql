-- Update product images in the database
-- Run this script in your PostgreSQL database

-- Update Chicken Breast (ID: 1)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/fresh-raw-chicken-breast-fillet-white-background_123827-17606.jpg'
WHERE id = 1;

-- Update Mutton Cubes (ID: 2)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/fresh-raw-mutton-cubes-white-background_123827-17607.jpg'
WHERE id = 2;

-- Update Fresh Eggs (ID: 3)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/fresh-eggs-white-background_123827-17608.jpg'
WHERE id = 3;

-- Update Fresh Chicken Breast (ID: 5)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/raw-chicken-breast-pieces-white-background_123827-17609.jpg'
WHERE id = 5;

-- Update Mutton Curry Cut (ID: 6)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/fresh-mutton-curry-cut-pieces-white-background_123827-17610.jpg'
WHERE id = 6;

-- Update Fresh Chicken Breast (ID: 8)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/raw-chicken-breast-fillet-white-background_123827-17611.jpg'
WHERE id = 8;

-- Update Mutton Curry Cut (ID: 9)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/fresh-mutton-curry-cut-white-background_123827-17612.jpg'
WHERE id = 9;

-- Update Prawns Medium (ID: 11)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/fresh-medium-prawns-white-background_123827-17613.jpg'
WHERE id = 11;

-- Update Goat Liver (ID: 12)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/fresh-goat-liver-white-background_123827-17614.jpg'
WHERE id = 12;

-- Update Fresh Chicken Breast (ID: 13)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/raw-chicken-breast-white-background_123827-17615.jpg'
WHERE id = 13;

-- Update Mutton Curry Cut (ID: 14)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/fresh-mutton-curry-cut-pieces-white-background_123827-17616.jpg'
WHERE id = 14;

-- Update Prawns Medium (ID: 16)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/fresh-prawns-medium-size-white-background_123827-17617.jpg'
WHERE id = 16;

-- Update Goat Liver (ID: 17)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/fresh-goat-liver-pieces-white-background_123827-17618.jpg'
WHERE id = 17;

-- Update Fresh Chicken Breast (ID: 18)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/raw-chicken-breast-fillet-white-background_123827-17619.jpg'
WHERE id = 18;

-- Update Mutton Curry Cut (ID: 19)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/fresh-mutton-curry-cut-white-background_123827-17620.jpg'
WHERE id = 19;

-- Update Prawns Medium (ID: 21)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/fresh-medium-prawns-white-background_123827-17621.jpg'
WHERE id = 21;

-- Update Goat Liver (ID: 22)
UPDATE meatbox.products 
SET image_url = 'https://img.freepik.com/premium-photo/fresh-goat-liver-white-background_123827-17622.jpg'
WHERE id = 22;

-- Verify the updates
SELECT id, name, category_id, image_url 
FROM meatbox.products 
WHERE id IN (1, 2, 3, 5, 6, 8, 9, 11, 12, 13, 14, 16, 17, 18, 19, 21, 22)
ORDER BY id;
