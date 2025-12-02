const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function testResumeEndpoint() {
  try {
    console.log('Testing resume endpoint...');
    
    // Test without authentication - should return 401
    try {
      const response = await axios.get(`${API_BASE}/resume`);
      console.log('❌ Unexpected success without auth:', response.data);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.log('✅ Correctly returned 401 without auth');
      } else {
        console.log('❌ Unexpected error without auth:', error.message);
      }
    }
    
    // Test health endpoint to confirm server is running
    try {
      const healthResponse = await axios.get(`${API_BASE}/health`);
      console.log('✅ Health check passed:', healthResponse.data);
    } catch (error) {
      console.log('❌ Health check failed:', error.message);
    }
    
  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

testResumeEndpoint();