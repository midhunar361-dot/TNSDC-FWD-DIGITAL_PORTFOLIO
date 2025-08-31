/* General Reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Poppins", sans-serif;
}

body {
  background: #ffffff; /* White */
  color: #333;
  line-height: 1.6;
}

/* Header */
header {
  background: #9370db; /* Lavender Purple */
  padding: 15px 20px;
  position: sticky;
  top:0;
}

header .logo {
  color: #fff;
  font-size: 20px;
  font-weight: bold;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 20px;
  float:topleft;
}

.nav-links a {
  color: #fff;
  text-decoration: none;
  font-weight: bold;
}

.nav-links a:hover {
  text-decoration: underline;
}

/* Sections */
section {
  padding: 50px 20px;
  text-align: center;
}

/* Home */
.home {
  background: linear-gradient(to right, #e6e6fa, #d8bfd8); /* Light lavender gradient */
  color: #333;
}

.home h2 {
  font-size: 28px;
  margin-bottom: 10px;
}

.home p {
  margin-bottom: 20px;
}

.btn {
  padding: 10px 20px;
  background: #9370db;
  color: #fff;
  text-decoration: none;
  border-radius: 5px;
  font-weight: bold;
}

.btn:hover {
  background: #6a5acd;
}

/* About */
.about p {
  max-width: 600px;
  margin: 20px auto 0;
}

.profile-photo img {
  width: 180px;
  height: 180px;
  object-fit: cover;
  border: 4px solid #9370db;
  border-radius: 50%; /* Circle shape */
  margin: 15px 0;
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}

/* Projects */
.projects a {
  display: inline-block;
  margin-top: 10px;
  padding: 10px 15px;
  border: 2px solid #9370db;
  border-radius: 5px;
  color: #9370db;
  text-decoration: none;
}

.projects a:hover {
  background: #9370db;
  color: #fff;
}

/* Achievements */
.achievements ul {
  list-style: square inside;
  max-width: 500px;
  margin: 20px auto 0;
  text-align: left;
}

/* Contact */
.contact form {
  max-width: 400px;
  margin: 0 auto;
}

.contact input,
.contact textarea {
  width: 100%;
  padding: 10px;
  margin: 8px 0;
  border: 1px solid #ccc;
  border-radius: 5px;
}

.contact button {
  padding: 10px 20px;
  border: none;
  background: #9370db;
  color: #fff;
  font-weight: bold;
  border-radius: 5px;
  cursor: pointer;
}

.contact button:hover {
  background: #6a5acd;
}