const axios = require('axios');

const API_URL = 'http://127.0.0.1:5000/api';

async function runTests() {
  console.log('🧪 Testing DevTrack API...\n');

  try {
    // Test 1: Register Student
    console.log('Test 1️⃣ Register Student');
    const registerRes = await axios.post(`${API_URL}/auth/register`, {
      name: 'Madhan Kumar',
      email: 'madhan@srm.edu.in',
      password: 'test1234',
      regNo: '922523205082',
      dept: 'CSE',
      year: 2,
      section: 'A',
      batch: '2023-27',
      role: 'student'
    });
    console.log('✅ Register successful');
    console.log('Token:', registerRes.data.token.substring(0, 20) + '...');
    console.log('User:', registerRes.data.user.name, '-', registerRes.data.user.role);
    console.log('');

    // Test 2: Login Student
    console.log('Test 2️⃣ Login Student');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'madhan@srm.edu.in',
      password: 'test1234'
    });
    console.log('✅ Login successful');
    const token = loginRes.data.token;
    console.log('');

    // Test 3: Get Profile
    console.log('Test 3️⃣ Get Student Profile');
    const meRes = await axios.get(`${API_URL}/students/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Profile fetched');
    console.log('User:', meRes.data.user.name);
    console.log('Stats XP:', meRes.data.stats.xp);
    console.log('');

    // Test 4: Update Handles
    console.log('Test 4️⃣ Set LeetCode/GitHub Handles');
    const handlesRes = await axios.put(
      `${API_URL}/students/handles`,
      {
        githubHandle: 'R-madhankumar',
        leetcodeHandle: 'tourist'
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log('✅ Handles updated');
    console.log('GitHub:', handlesRes.data.user.githubHandle);
    console.log('LeetCode:', handlesRes.data.user.leetcodeHandle);
    console.log('New XP:', handlesRes.data.stats.xp);
    console.log('');

    // Test 5: Register Staff
    console.log('Test 5️⃣ Register Staff');
    const staffRegRes = await axios.post(`${API_URL}/auth/register`, {
      name: 'Staff Member',
      email: 'staff@srm.edu.in',
      password: 'staffpass123',
      role: 'staff',
      secretCode: 'SRMSTAFF2024'
    });
    console.log('✅ Staff registered');
    console.log('Staff Token:', staffRegRes.data.token.substring(0, 20) + '...');
    console.log('');

    // Test 6: Staff Login
    console.log('Test 6️⃣ Staff Login');
    const staffLoginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'staff@srm.edu.in',
      password: 'staffpass123',
      secretCode: 'SRMSTAFF2024'
    });
    console.log('✅ Staff login successful');
    const staffToken = staffLoginRes.data.token;
    console.log('');

    // Test 7: Get Students List
    console.log('Test 7️⃣ Get Students List (Staff)');
    const studentsRes = await axios.get(`${API_URL}/staff/students`, {
      headers: { Authorization: `Bearer ${staffToken}` }
    });
    console.log('✅ Students fetched:', studentsRes.data.length, 'students');
    if (studentsRes.data.length > 0) {
      console.log('Sample:', studentsRes.data[0].name, '-', studentsRes.data[0].xp, 'XP');
    }
    console.log('');

    // Test 8: Export CSV
    console.log('Test 8️⃣ Export Students CSV');
    const exportRes = await axios.get(`${API_URL}/staff/export`, {
      headers: { Authorization: `Bearer ${staffToken}` },
      responseType: 'text'
    });
    console.log('✅ CSV export successful');
    console.log('CSV size:', exportRes.data.length, 'bytes');
    console.log('First 200 chars:', exportRes.data.substring(0, 200));
    console.log('');

    console.log('🎉 ALL TESTS PASSED! Backend is ready.\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Test failed:');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Error:', error.response.data);
    } else {
      console.error(error.message);
    }
    process.exit(1);
  }
}

runTests();
