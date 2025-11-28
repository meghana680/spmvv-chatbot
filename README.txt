HOW TO USE THIS CHATBOT PROJECT
================================

1. Unzip the folder.
2. Open the file `index.html` in your browser (Chrome recommended).
3. Type a question and click SEND.
4. The bot will answer using the FAQ file `data/faqs.json` and speak the answer.

To edit questions & answers:
----------------------------
- Open `data/faqs.json` in any text editor.
- Add or edit the objects: each item has a 'question' and 'answer' field.
- Save the file and refresh the browser.

To change to your university:
-----------------------------
- Open `script.js` and change `UNIVERSITY_URL` at the top.
- Update FAQs in `data/faqs.json` with your campus information.

QR Code:
--------
- Generate a QR code that points to the chatbot URL (local or hosted).
- Save it as `assets/qr.png` inside the project.
- The image will automatically appear on the right side panel.

Voice:
------
- Text-to-speech uses the browser's speechSynthesis API.
- It may not work on very old browsers or if sound is blocked.
