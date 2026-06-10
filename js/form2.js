 
document.getElementById('resumeForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const location = document.getElementById('location').value;
    const linkedin = document.getElementById('linkedin').value;
    const summary = document.getElementById('summary').value;
    const experience = document.getElementById('experience').value;
    const skills = document.getElementById('skills').value;
    const languages = document.getElementById('languages').value;
    const hobbies = document.getElementById('hobbies').value;
    const education = document.getElementById('education').value;
    const projects = document.getElementById('projects').value;
    const awards = document.getElementById('awards').value;

    const mailtoLink = `mailto:admin@example.com?subject=New%20Resume%20Submission&body=
    Full%20Name: ${name}%0A
    Email: ${email}%0A
    Phone: ${phone}%0A
    Location: ${location}%0A
    LinkedIn: ${linkedin}%0A
    Summary: ${summary}%0A
    Experience: ${experience}%0A
    Skills: ${skills}%0A
    Languages: ${languages}%0A
    Hobbies: ${hobbies}%0A
    Education: ${education}%0A
    Projects: ${projects}%0A
    Awards: ${awards}`;
    
    window.location.href = mailtoLink;
    
    alert('Your information has been submitted successfully!');
});