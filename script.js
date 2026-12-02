const categoryButtons = document.querySelectorAll(".menu-category");
const dishCategories = document.querySelectorAll(".dish-category");
const menuCategories = document.querySelector(".menu-categories");
const backButton = document.querySelector(".back-to-menu");
const reservationForm = document.querySelector("#reservation-form");
const successMessage = document.querySelector("#success-message");



/* 
 * MENU CATEGORY FILTERING
 *
 * 1. Loop through all menu category buttons.
 * 2. Add a click event listener to each button.
 * 3. Get the selected category from the button's data-category attribute.
 * 4. Hide the menu categories container.
 * 5. Display the back-to-menu button.
 * 6. Loop through all dish categories.
 * 7. Compare the selected category with each dish category ID.
 * 8. Display the selected dish category if IDs match.
 * 9. Hide all other dish categories.
 */


categoryButtons.forEach((button) => {
    button.addEventListener("click", function () {
        categoryButtons.forEach((menuButton) => {
            menuButton.classList.remove("active");
        });
        button.classList.add("active");
        const selectedCategory = button.dataset.category;
        menuCategories.style.display = "none";
        backButton.style.display = "block";
        dishCategories.forEach((category) => {
            if (selectedCategory === category.id) {
                category.style.display = "grid";
            } else {
                category.style.display = "none";
            }
        });
    });
});

/*
 * RETURN TO MENU CATEGORIES
 *
 * 1. Add a click event listener to the back-to-menu button.
 * 2. Loop through all dish categories.
 * 3. Hide all dish categories.
 * 4. Remove the active class from all category buttons.
 * 5. Display the menu categories container again.
 * 6. Hide the back-to-menu button.
 */

backButton.addEventListener("click", function () {

    dishCategories.forEach((category) => {
        category.style.display = "none";
    });

    categoryButtons.forEach((menuButton) => {
        menuButton.classList.remove("active");
    });

    menuCategories.style.display = "grid";
    backButton.style.display = "none";

});

/*
 * RESERVATION FORM FUNCTIONALITY
 *
 * 1. Listen for the form submit event.
 * 2. Prevent the default page reload.
 * 3. Collect the customer's name, email, reservation date,
 *    reservation time, and number of guests.
 * 4. Get the current date and compare it with the selected date.
 * 5. Prevent reservations for dates in the past.
 * 6. Validate the reservation time (12:00 - 22:00).
 * 7. Validate the number of guests (minimum 1, maximum 10).
 * 8. Display a success message when all validations pass.
 * 9. Reset the form after successful submission.
 */

reservationForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const customerName = document.querySelector("#name").value;
    const customerEmail = document.querySelector("#email").value;
    const reservationDate = document.querySelector("#date").value;
    const reservationTime = document.querySelector("#time").value;
    const numberOfGuests = document.querySelector("#guests").value;
  
   const messageText = successMessage.querySelector("p");

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(reservationDate);



    if (selectedDate < today) {
        alert("Seleziona una data futura.");
        return;
    }

    if (reservationTime < "12:00" || reservationTime > "22:00") {
        alert("Le prenotazione sono disponibili dalle 12:00 alle 22:00");
        return;
    }


    if (Number(numberOfGuests) < 1 || Number(numberOfGuests) > 10) {
        alert("Il numero di persone deve essere compreso tra 1 e 10.");
        return;
    } else {
        successMessage.style.display = "block";
        messageText.textContent = `Grazie ${customerName}! La tua richiesta di prenotazione è stata ricevuta.`;
        reservationForm.reset();
    }
});