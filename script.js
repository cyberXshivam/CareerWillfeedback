const subjects = [
"Arithmetic",
"Advance Math",
"English",
"Reasoning",
"History",
"Geography",
"Economics",
"Polity",
"Physics",
"Chemistry",
"Biology",
"Computer",
"Static GK"
];

const form = document.getElementById("feedbackForm");

subjects.forEach(subject=>{

form.innerHTML += `
<div class="subject-card">

<h2>${subject}</h2>

<p class="rating-title">
Subject Feedback
</p>

<div class="options">

<label class="option">
<input type="radio" name="${subject}">
 Bad
</label>

<label class="option">
<input type="radio" name="${subject}">
 Good
</label>

<label class="option">
<input type="radio" name="${subject}">
 Very Good
</label>

</div>

<p class="rating-title">
Extra Suggestion / Feedback
</p>

<textarea placeholder="Write feedback for ${subject}"></textarea>

</div>
`;
});

form.innerHTML += `

<div class="subject-card">

<h2>Regular Classes Timing</h2>

<p class="rating-title">
Are classes running on time regularly?
</p>

<div class="options">

<label class="option">
<input type="radio" name="class">
 Yes
</label>

<label class="option">
<input type="radio" name="class">
 Sometimes
</label>

<label class="option">
<input type="radio" name="class">
 No
</label>

</div>

</div>

<div class="subject-card">

<h2>Teacher Behaviour Feedback</h2>

<div class="options">

<label class="option">
<input type="radio" name="teacher">
 Bad
</label>

<label class="option">
<input type="radio" name="teacher">
 Good
</label>

<label class="option">
<input type="radio" name="teacher">
 Very Good
</label>

</div>

<textarea placeholder="Teacher feedback"></textarea>

</div>

<div class="subject-card">

<h2>CW Staff Feedback</h2>

<div class="options">

<label class="option">
<input type="radio" name="staff">
 Bad
</label>

<label class="option">
<input type="radio" name="staff">
 Good
</label>

<label class="option">
<input type="radio" name="staff">
 Very Good
</label>

</div>

<textarea placeholder="Staff feedback"></textarea>

</div>

<button class="submit-btn" onclick="submitFeedback()">
Submit Feedback
</button>

<div class="footer">
© CareerWill Indore Office Feedback Form
</div>
`;

function submitFeedback(){
alert("Thank You ❤️ Feedback Submitted Successfully");
}