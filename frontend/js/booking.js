document
.getElementById("bookingForm")
.addEventListener("submit",function(e){

e.preventDefault();

let booking={

providerId:
localStorage.getItem("providerId"),

date:
document.getElementById("date").value,

time:
document.getElementById("time").value

};

let bookings=
JSON.parse(
localStorage.getItem("bookings")
)||[];

bookings.push(booking);

localStorage.setItem(
"bookings",
JSON.stringify(bookings)
);

alert(
"Booking Confirmed!"
);

window.location.href=
"dashboard.html";

});