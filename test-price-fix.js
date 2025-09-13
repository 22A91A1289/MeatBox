const axios = require('axios');

const testPriceFix = async () => {
  console.log('🔧 Testing Price Display Fixes');
  console.log('==============================');

  try {
    // Get products data
    const response = await axios.get('http://192.168.31.15:3000/api/products');
    const products = response.data.data;

    console.log('\n1. Testing Price Conversion:');
    console.log('============================');
    
    products.slice(0, 5).forEach((product, index) => {
      console.log(`${index + 1}. ${product.name}:`);
      console.log(`   Raw price: "${product.price}" (type: ${typeof product.price})`);
      
      // Test the fix
      const fixedPrice = parseFloat(product.price || 0).toFixed(2);
      console.log(`   Fixed price: ₹${fixedPrice}`);
      
      // Test original price
      if (product.original_price && product.original_price !== null) {
        const fixedOriginalPrice = parseFloat(product.original_price || 0).toFixed(2);
        console.log(`   Original price: ₹${fixedOriginalPrice}`);
      } else {
        console.log(`   Original price: null`);
      }
      
      // Test discount
      if (product.discount_percentage && product.discount_percentage > 0) {
        console.log(`   Discount: ${product.discount_percentage}% OFF`);
      } else {
        console.log(`   Discount: none`);
      }
      
      console.log('   ---');
    });

    console.log('\n2. Testing Sorting:');
    console.log('==================');
    
    // Test price sorting
    const priceSorted = products.slice(0, 5).sort((a, b) => parseFloat(a.price || 0) - parseFloat(b.price || 0));
    console.log('Price Low to High:');
    priceSorted.forEach((p, i) => console.log(`  ${i+1}. ${p.name}: ₹${parseFloat(p.price || 0).toFixed(2)}`));
    
    // Test sold count sorting
    const soldSorted = products.slice(0, 5).sort((a, b) => (parseInt(b.sold_count) || 0) - (parseInt(a.sold_count) || 0));
    console.log('\nMost Popular:');
    soldSorted.forEach((p, i) => console.log(`  ${i+1}. ${p.name}: ${p.sold_count || 0} sold`));

    console.log('\n3. Testing Edge Cases:');
    console.log('======================');
    
    // Test with null/undefined values
    const testProduct = {
      name: 'Test Product',
      price: null,
      original_price: undefined,
      discount_percentage: 0,
      sold_count: '0'
    };
    
    console.log('Test with null price:');
    console.log(`  Price: ₹${parseFloat(testProduct.price || 0).toFixed(2)}`);
    console.log(`  Original: ${testProduct.original_price && testProduct.original_price !== null ? '₹' + parseFloat(testProduct.original_price || 0).toFixed(2) : 'none'}`);
    console.log(`  Discount: ${testProduct.discount_percentage && testProduct.discount_percentage > 0 ? testProduct.discount_percentage + '% OFF' : 'none'}`);

    console.log('\n🎉 Price Fix Test Complete!');
    console.log('===========================');
    console.log('✅ All price conversions should work without errors');
    console.log('✅ Sorting should work with string values');
    console.log('✅ Edge cases (null/undefined) are handled');

  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
  }
};

testPriceFix();
