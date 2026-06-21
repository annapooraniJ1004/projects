let bookings=
JSON.parse(
localStorage.getItem("bookings")
)||[];

let container=
document.getElementById(
"bookingContainer"
);

bookings.forEach(b=>{

container.innerHTML += `

<div class="card">

<h3>
Provider ID:
${b.providerId}
</h3>

<p>
Date:
${b.date}
</p>

<p>
Time:
${b.time}
</p>

</div>

`;

});