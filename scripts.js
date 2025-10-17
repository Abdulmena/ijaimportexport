
function sendMail(){
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  if(!name || !email || !subject || !message){ alert('Please complete all fields.'); return false; }
  const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
  const mailto = 'mailto:esmailjibril0@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + body;
  window.location.href = mailto;
  return false;
}
