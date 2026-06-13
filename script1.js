let total = 0;

function addService(service, price)
{
    let list =
        document.getElementById("serviceList");

    let li =
        document.createElement("li");

    li.innerHTML =
        service + " - ₹" + price;

    list.appendChild(li);

    total += price;

    document.getElementById("total")
    .innerHTML = total;
}

function removeService(price)
{
    if(total >= price)
    {
        total -= price;

        document.getElementById("total")
        .innerHTML = total;
    }
}

function bookNow()
{
    let email =
        document.getElementById("email").value;

    if(email == "")
    {
        alert("Please Enter Email");
        return;
    }

    document.getElementById("message")
    .innerHTML =
    "Thank You For Booking The Service. We will get back to you soon!";
}