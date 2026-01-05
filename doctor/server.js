const http = require('http');
const fs = require('fs');
const path = require('path');

// Function to generate 20-minute slots from 1:30 PM to 5 PM
const generateSlots = () => {
  const slots = [];
  let startTime = new Date();
  startTime.setHours(13, 30, 0); // Start at 1:30 PM

  const endTime = new Date();
  endTime.setHours(17, 0, 0); // End at 5:00 PM

  while (startTime < endTime) {
    const slotStart = startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    startTime.setMinutes(startTime.getMinutes() + 20); // Increment by 20 minutes
    const slotEnd = startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    slots.push(`${slotStart} - ${slotEnd}`);
  }

  return slots;
};

const server = http.createServer((req, res) => {
  const filePath = path.join(__dirname, 'index.html');
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end('Error loading file');
    } else {
      const slots = generateSlots();
      const slotsHtml = slots.map(slot => `<li>${slot}</li>`).join('');
      const updatedContent = content.toString().replace('{{slots}}', slotsHtml);

      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(updatedContent);
    }
  });
});

server.listen(8081, () => {
  console.log('Server running at http://127.0.0.1:8081/');
});