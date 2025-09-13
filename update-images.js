const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// Database configuration
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'meatbox_db',
  password: process.env.DB_PASSWORD || 'your_password',
  port: process.env.DB_PORT || 5432,
});

// Load the image mapping data
const imageMappingPath = path.join(__dirname, 'product-images-mapping.json');
const imageData = JSON.parse(fs.readFileSync(imageMappingPath, 'utf8'));

async function updateProductImages() {
  const client = await pool.connect();
  
  try {
    console.log('🔄 Starting product image updates...');
    
    for (const product of imageData.product_images) {
      try {
        const result = await client.query(
          'UPDATE meatbox.products SET image_url = $1 WHERE id = $2',
          [product.image_url, product.id]
        );
        
        if (result.rowCount > 0) {
          console.log(`✅ Updated image for product ID ${product.id}: ${product.name}`);
        } else {
          console.log(`⚠️  No product found with ID ${product.id}: ${product.name}`);
        }
      } catch (error) {
        console.error(`❌ Error updating product ID ${product.id}:`, error.message);
      }
    }
    
    // Verify updates
    console.log('\n🔍 Verifying updates...');
    const verifyResult = await client.query(
      `SELECT id, name, category_id, image_url 
       FROM meatbox.products 
       WHERE id IN (${imageData.product_images.map(p => p.id).join(',')})
       ORDER BY id`
    );
    
    console.log('\n📊 Updated products:');
    console.table(verifyResult.rows);
    
    console.log('\n✅ Product image updates completed!');
    
  } catch (error) {
    console.error('❌ Error updating product images:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

// Run the update
updateProductImages().catch(console.error);
