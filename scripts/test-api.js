async function test() {
  try {
    const res = await fetch('http://localhost:3000/api/auth/sign-in/email', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Origin': 'http://localhost:3000'
      },
      body: JSON.stringify({ email: 'pavankumarvisakoti047@gmail.com', password: 'Pavan@123', rememberMe: true })
    });
    console.log('Status:', res.status);
    console.log('Text:', await res.text());
  } catch (e) {
    console.error(e);
  }
}
test();
