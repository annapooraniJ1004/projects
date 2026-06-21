const providers = [

    {
        id:1,
        name:"Priya Makeup Studio",
        service:"Bridal Makeup",
        rating:4.9,
        price:5000,
        image:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800"
    },

    {
        id:2,
        name:"Lakshmi Mehndi Art",
        service:"Mehndi Design",
        rating:4.8,
        price:2500,
        image:"https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800"
    },

    {
        id:3,
        name:"Beauty Queen Salon",
        service:"Hair Styling",
        rating:4.7,
        price:3000,
        image:"https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800"
    }

];

function loadProviders(filteredProviders = providers){

    const container =
        document.getElementById(
            "providersContainer"
        );

    container.innerHTML = "";

    filteredProviders.forEach(provider=>{

        container.innerHTML += `

        <div class="provider-card">

            <img
                src="${provider.image}"
                class="provider-image"
            >

            <div class="provider-content">

                <div class="provider-name">
                    ${provider.name}
                </div>

                <div class="provider-service">
                    ${provider.service}
                </div>

                <div class="provider-rating">
                    ⭐ ${provider.rating}
                </div>

                <div class="provider-price">
                    ₹${provider.price}
                </div>

                <button
                    class="book-btn"
                    onclick="bookProvider('${provider.name}')"
                >
                    Book Now
                </button>

            </div>

        </div>

        `;
    });

}

function bookProvider(providerName){

    const bookings =
        JSON.parse(
            localStorage.getItem(
                "bookings"
            )
        ) || [];

    const booking = {

        provider: providerName,

        date:
            new Date()
            .toLocaleString()
    };

    bookings.push(booking);

    localStorage.setItem(
        "bookings",
        JSON.stringify(bookings)
    );

    loadBookingHistory();

    alert(
        "Booked successfully!"
    );
}

function loadBookingHistory(){

    const bookingHistory =
        document.getElementById(
            "bookingHistory"
        );

    const bookings =
        JSON.parse(
            localStorage.getItem(
                "bookings"
            )
        ) || [];

    if(bookings.length === 0){

        bookingHistory.innerHTML = `
            <p>No bookings yet.</p>
        `;

        return;
    }

    bookingHistory.innerHTML = "";

    bookings
    .slice()
    .reverse()
    .forEach(booking=>{

        bookingHistory.innerHTML += `

        <div class="booking-item">

            <div class="booking-provider">

                ${booking.provider}

            </div>

            <div class="booking-date">

                ${booking.date}

            </div>

        </div>

        `;
    });

}

loadProviders();

loadBookingHistory();
function applyFilters(){

    let filtered =
        [...providers];

    const searchValue =
        document
        .getElementById(
            "searchInput"
        )
        .value
        .toLowerCase();

    const serviceValue =
        document
        .getElementById(
            "serviceFilter"
        )
        .value;

    const sortValue =
        document
        .getElementById(
            "sortFilter"
        )
        .value;

    if(searchValue){

        filtered =
            filtered.filter(
                provider =>
                    provider.name
                    .toLowerCase()
                    .includes(searchValue)
            );
    }

    if(serviceValue){

        filtered =
            filtered.filter(
                provider =>
                    provider.service
                    === serviceValue
            );
    }

    if(sortValue === "rating"){

        filtered.sort(
            (a,b)=>
                b.rating-a.rating
        );
    }

    if(sortValue === "priceLow"){

        filtered.sort(
            (a,b)=>
                a.price-b.price
        );
    }

    if(sortValue === "priceHigh"){

        filtered.sort(
            (a,b)=>
                b.price-a.price
        );
    }

    loadProviders(filtered);
}

document
.getElementById(
    "searchInput"
)
.addEventListener(
    "keyup",
    applyFilters
);

document
.getElementById(
    "serviceFilter"
)
.addEventListener(
    "change",
    applyFilters
);

document
.getElementById(
    "sortFilter"
)
.addEventListener(
    "change",
    applyFilters
);

const profileModal =
    document.getElementById(
        "profileModal"
    );

document
.getElementById(
    "editProfileBtn"
)
.addEventListener(
    "click",
    () =>
    {
        profileModal.style.display =
            "block";
    }
);

window.onclick =
function(event){

    if(
        event.target
        === profileModal
    ){
        profileModal.style.display =
            "none";
    }
};

function loadProfile(){

    const profile =
        JSON.parse(
            localStorage.getItem(
                "profile"
            )
        );

    if(!profile)
        return;

    document
    .getElementById(
        "profileName"
    )
    .textContent =
        profile.name;

    document
    .getElementById(
        "profilePhone"
    )
    .textContent =
        profile.phone;

    document
    .getElementById(
        "profileImage"
    )
    .src =
        profile.image;
}

document
.getElementById(
    "saveProfileBtn"
)
.addEventListener(
    "click",
    function(){

        const name =
            document
            .getElementById(
                "nameInput"
            )
            .value;

        const phone =
            document
            .getElementById(
                "phoneInput"
            )
            .value;

        const file =
            document
            .getElementById(
                "imageInput"
            )
            .files[0];

        if(file){

            const reader =
                new FileReader();

            reader.onload =
            function(e){

                const profile = {

                    name:name,

                    phone:phone,

                    image:e.target.result
                };

                localStorage.setItem(
                    "profile",
                    JSON.stringify(profile)
                );

                loadProfile();

                profileModal.style.display =
                    "none";
            };

            reader.readAsDataURL(
                file
            );
        }
    }
);

loadProfile();

const menuBtn =
    document.getElementById(
        "menuBtn"
    );

const sidebar =
    document.querySelector(
        ".sidebar"
    );

const overlay =
    document.getElementById(
        "overlay"
    );

menuBtn.addEventListener(
    "click",
    function(){

        sidebar.classList.toggle(
            "active"
        );

        overlay.classList.toggle(
            "active"
        );

    }
);

overlay.addEventListener(
    "click",
    function(){

        sidebar.classList.remove(
            "active"
        );

        overlay.classList.remove(
            "active"
        );

    }
);