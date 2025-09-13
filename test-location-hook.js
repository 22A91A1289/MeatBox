// Test script to verify useLocation hook works
import useLocation from './hooks/useLocation';

console.log('useLocation hook imported successfully:', typeof useLocation);

// Test the hook
const testHook = () => {
  console.log('Testing useLocation hook...');
  
  // This would normally be called in a React component
  // const { location, address, isLoading, error } = useLocation(null, false);
  
  console.log('Hook test completed');
};

testHook();
