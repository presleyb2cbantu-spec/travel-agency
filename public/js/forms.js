import { db } from "./firebase-init.js";
import { main } from "./index.js";

export async function populateTripDropdown() {
    try {
        const tripsRef = db.collection("trips");
        const querySnapshot = await tripsRef.orderBy("startDate", "desc").get();
        
        const selectElement = document.getElementById('trip-link');
        selectElement.innerHTML = '';

        if (querySnapshot.empty) {
            const noOption = document.createElement('option');
            noOption.textContent = "No trips available";
            noOption.value = "";
            noOption.disabled = true;
            selectElement.appendChild(noOption);
            return;
        }

        querySnapshot.forEach(doc => {
            const trip = doc.data();
            const option = document.createElement('option');
            option.value = doc.id;
            option.textContent = trip.tripName;
            selectElement.appendChild(option);
        });

    } catch (e) {
        console.error("Error populating trip dropdown:", e);
    }
}

export async function addTrip(event) {
    event.preventDefault();

    const tripForm = document.getElementById('add-trip-form');
    const tripData = {
        tripName: tripForm['trip-name'].value,
        startDate: new Date(tripForm['start-date'].value),
        endDate: new Date(tripForm['end-date'].value),
        numTravelers: Number(tripForm['num-travelers'].value),
        quotedPrice: Number(tripForm['quoted-price'].value)
    };
    
    try {
        await db.collection("trips").add(tripData);
        alert("Trip added successfully!");
        tripForm.reset();
        await main();
        
    } catch (e) {
        console.error("Error adding trip:", e);
        alert("Failed to add trip. Check the console for details.");
    }
}

export async function addTransaction(event) {
    event.preventDefault();

    const transactionForm = document.getElementById('add-transaction-form');
    const transactionData = {
        type: transactionForm['transaction-type'].value,
        amount: Number(transactionForm['transaction-amount'].value),
        category: transactionForm['transaction-category'].value,
        date: new Date(transactionForm['transaction-date'].value),
        tripId: transactionForm['trip-link'].value
    };

    try {
        await db.collection("transactions").add(transactionData);
        alert("Transaction added successfully!");
        transactionForm.reset();
        await main();
        
    } catch (e) {
        console.error("Error adding transaction:", e);
        alert("Failed to add transaction. Check the console for details.");
    }
}