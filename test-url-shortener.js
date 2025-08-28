
console.log("Testing URL Shortener Features...");

console.log("Test 1: localStorage availability");
if (typeof localStorage !== 'undefined') {
  console.log("✓ localStorage is available");
} else {
  console.log("✗ localStorage is not available");
}

console.log("Test 2: Clipboard API availability");
if (typeof navigator.clipboard !== 'undefined') {
  console.log("✓ Clipboard API is available");
} else {
  console.log("✗ Clipboard API is not available (copy functionality may not work)");
}

console.log("Test 3: URL validation logic");
const testUrls = [
  "https://example.com",
  "http://example.com", 
  "example.com",
  "",
  "invalid-url"
];

testUrls.forEach((url, index) => {
  const isValid = url.startsWith('http://') || url.startsWith('https://');
  console.log(`  URL ${index + 1}: "${url}" - ${isValid ? '✓ Valid' : '✗ Invalid'}`);
});

console.log("Test 4: Short code generation");
const generateShortCode = (customCode = '') => {
  return customCode || Math.random().toString(36).substring(2, 8);
};

console.log(`  Random code: ${generateShortCode()}`);
console.log(`  Custom code: ${generateShortCode('custom')}`);

console.log("\nAll tests completed. Open http://localhost:3001 in your browser to test the UI.");
