import https from 'https';

function checkRedirect(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve(res.headers.location);
    });
  });
}

const urls = [
  'https://forms.gle/cWMCvG8WNnmDLJnY6',
  'https://forms.gle/M4utGDrs2nQoSEj2A',
  'https://forms.gle/T6uLo8vJhAYKN4Y8A'
];

Promise.all(urls.map(checkRedirect)).then(locations => {
  console.log('Redirects:');
  locations.forEach((loc, idx) => {
    console.log(`${urls[idx]} -> ${loc}`);
  });
});
