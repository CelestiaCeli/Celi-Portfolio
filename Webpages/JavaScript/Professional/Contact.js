const email = "Q29udGFjdEBjZWxpd2VsaS5uZXQ="

function GetEmail()
{
	const form = document.getElementById("contactForm");
	form.setAttribute("href", "mailto:".concat(atob(email)));
}

addEventListener('load', (event) => { GetEmail() });
