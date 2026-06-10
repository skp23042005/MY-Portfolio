
document.getElementById('content Form').addEventListener('submit', function(event) {
    event.preventDefault();
     
    const education = document.getElementById('sname').value;
    const projects = document.getElementById('email').value;
    const nsubject = document.getElementById('nsubject').value;
    const message = document.getElementById('message').value;
  
    const mailtoLink = `mailto:admin@example.com?subject=New%20Resume%20Submission&body=
    
    : ${sname}%0A
    Projects: ${email}%0A
    Projects: ${projects}%0A
    Nsubject: ${nsubject}%0A
     Meassage: ${message}`;
    
    window.location.href = mailtoLink;
    
    alert('Your information has been submitted successfully!');
  });