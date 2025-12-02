// Test Resume API endpoints
// Run this after starting the server to test resume functionality

const API_BASE = 'http://localhost:5000/api';

// Test data
const testResumeData = {
  simpleData: {
    name: "Test User",
    jobTitle: "Software Developer",
    email: "test@example.com",
    phone: "+91 98765 43210",
    address: "Mumbai, India",
    summary: "Experienced software developer with expertise in React and Node.js",
    skills: ["React", "Node.js", "MongoDB", "JavaScript", "TypeScript"],
    experience: "Company ABC - Senior Developer - 2020-2023\n• Built scalable web applications\n• Led team of 3 developers",
    education: "B.Tech Computer Science - XYZ University - 2020\nGPA: 8.5/10",
    photoUrl: ""
  },
  selectedTemplate: 2,
  isPublic: false
};

// You'll need to replace this with a valid JWT token
const authToken = 'YOUR_JWT_TOKEN_HERE';

async function testResumeAPIs() {
  try {
    console.log('🧪 Testing Resume APIs...\n');

    // 1. Save Resume
    console.log('1. Testing Save Resume...');
    const saveResponse = await fetch(`${API_BASE}/resume`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify(testResumeData)
    });
    const saveResult = await saveResponse.json();
    console.log('Save Result:', saveResult.success ? '✅ Success' : '❌ Failed');
    console.log(saveResult);

    // 2. Get Resume
    console.log('\n2. Testing Get Resume...');
    const getResponse = await fetch(`${API_BASE}/resume`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    const getResult = await getResponse.json();
    console.log('Get Result:', getResult.success ? '✅ Success' : '❌ Failed');
    console.log(getResult);

    // 3. Update Resume
    console.log('\n3. Testing Update Resume...');
    const updatedData = {
      ...testResumeData,
      simpleData: {
        ...testResumeData.simpleData,
        name: "Updated Test User",
        summary: "Updated summary with more experience"
      },
      selectedTemplate: 3
    };
    
    const updateResponse = await fetch(`${API_BASE}/resume`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify(updatedData)
    });
    const updateResult = await updateResponse.json();
    console.log('Update Result:', updateResult.success ? '✅ Success' : '❌ Failed');
    console.log(updateResult);

    console.log('\n🎉 All Resume API tests completed!');

  } catch (error) {
    console.error('❌ Test Error:', error);
  }
}

// Uncomment to run tests (make sure to add valid auth token first)
// testResumeAPIs();