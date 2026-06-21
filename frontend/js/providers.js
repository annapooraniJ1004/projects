async function loadProviders(){

    const response =
        await fetch(
            "http://127.0.0.1:8000/providers"
        );

    const providers =
        await response.json();

    displayProviders(providers);
}

function displayProviders(data){

    const container =
        document.getElementById(
            "providersContainer"
        );

    container.innerHTML = "";

    data.forEach(provider=>{

        container.innerHTML += `

        <div class="card">

            <h2>${provider.name}</h2>

            <p>
                Service:
                ${provider.service}
            </p>

            <p>
                Rating:
                ⭐ ${provider.rating}
            </p>

            <p>
                Price:
                ₹${provider.price}
            </p>

            <button onclick="bookProvider(${provider.id})">
                Book Now
            </button>

        </div>

        `;
    });
}

displayProviders(providers);

document
.getElementById("sort")
.addEventListener("change",function(){

    let value = this.value;

    let sorted =
        [...providers];

    if(value==="rating"){

        sorted.sort(
            (a,b)=>
            b.rating-a.rating
        );
    }

    if(value==="price"){

        sorted.sort(
            (a,b)=>
            a.price-b.price
        );
    }

    displayProviders(sorted);
});

function bookProvider(id){

    localStorage.setItem(
        "providerId",
        id
    );

    window.location.href =
        "booking.html";
}