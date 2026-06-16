import https from 'https';
const url = 'https://lh3.googleusercontent.com/aida/ADBb0ujWfVCyYZTjcwcpao5T8rAB5Z8n-2VdAVLSwcOOXGCmFtSMDbWgiKetJoOrC0pCa4NrLA3WwxGvu2VqTzzqL8nQpz_0Bs2QtjU17WqD9G9AGybUTgkuFZpP5a6lFYHUjMXbVWuLLhEmpujq4O7dYYd4Gfn2pAE81O7J5LSm_FDtdsvOx13FAKg1bQtYTKOEehNIwa07b4fPbUEgpSzoOTROEC2fLrNvVYAdlyAMJIEomSLQre4BtJB0C_yG7PCluwvkq5sJlYXyqg';

https.get(url, (res) => {
  if (res.statusCode !== 200) {
    console.error(`Failed to fetch image: ${res.statusCode}`);
    process.exit(1);
  }
  const chunks: any[] = [];
  res.on('data', (chunk) => chunks.push(chunk));
  res.on('end', () => {
    const buffer = Buffer.concat(chunks);
    console.log(buffer.toString('base64'));
  });
}).on('error', (e) => {
  console.error(e.message);
  process.exit(1);
});
