import { db } from "./firebase-init.js";

export async function getDashboardMetrics() {
    try {
        const today = new Date();
        const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

        const transactionsRef = db.collection("transactions");
        const q = transactionsRef.where("date", ">=", firstDayOfMonth).where("date", "<=", lastDayOfMonth);
        const querySnapshot = await q.get();

        let totalRevenue = 0;
        let totalExpenses = 0;

        querySnapshot.forEach((doc) => {
            const transaction = doc.data();
            if (transaction.type === "income") {
                totalRevenue += transaction.amount;
            } else if (transaction.type === "expense") {
                totalExpenses += transaction.amount;
            }
        });

        const netProfit = totalRevenue - totalExpenses;

        document.getElementById('total-revenue-value').textContent = `$${totalRevenue.toFixed(2)}`;
        document.getElementById('total-expenses-value').textContent = `$${totalExpenses.toFixed(2)}`;
        document.getElementById('net-profit-value').textContent = `$${netProfit.toFixed(2)}`;

    } catch (e) {
        console.error("Error getting dashboard metrics:", e);
        throw new Error("Failed to load metrics.");
    }
}

export async function getRecentTrips() {
    try {
        const tripsRef = db.collection("trips");
        const recentTripsQuery = tripsRef.orderBy("startDate", "desc").limit(5);
        const querySnapshot = await recentTripsQuery.get();

        const tripsList = document.getElementById('trips-list');
        const loadingMessage = document.getElementById('loading-trips-message');
        const tripsTable = document.getElementById('trips-table');

        tripsList.innerHTML = '';

        if (querySnapshot.empty) {
            loadingMessage.textContent = 'No trips found.';
            return;
        }

        for (const doc of querySnapshot.docs) {
            const trip = doc.data();
            const tripId = doc.id;

            const transactionsRef = db.collection("transactions");
            const transactionsQuery = transactionsRef.where("tripId", "==", tripId);
            const transactionsSnapshot = await transactionsQuery.get();

            let totalIncome = 0;
            let totalExpenses = 0;

            transactionsSnapshot.forEach(transDoc => {
                const transaction = transDoc.data();
                if (transaction.type === 'income') {
                    totalIncome += transaction.amount;
                } else if (transaction.type === 'expense') {
                    totalExpenses += transaction.amount;
                }
            });

            const netProfit = totalIncome - totalExpenses;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${trip.tripName}</td>
                <td>$${netProfit.toFixed(2)}</td>
            `;
            tripsList.appendChild(row);
        }

        loadingMessage.style.display = 'none';
        tripsTable.style.display = 'table';

    } catch (e) {
        console.error("Error getting recent trips:", e);
        throw new Error("Failed to load trip data.");
    }
}