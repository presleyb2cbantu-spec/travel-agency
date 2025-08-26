import { getDashboardMetrics, getRecentTrips } from "./dashboard.js";
import { populateTripDropdown, addTrip, addTransaction } from "./forms.js";

// Main function to run when the page loads
export async function main() {
    try {
        await getDashboardMetrics();
        await getRecentTrips();
        
        document.getElementById('loading-message').style.display = 'none';
        document.getElementById('dashboard-container').style.display = 'block';

    } catch (e) {
        document.getElementById('loading-message').textContent = 'Failed to load dashboard. Check the console for errors.';
        console.error(e);
    }
}

// --- New Tab Switching Logic ---
function showTab(tabId, button) {
    const allTabs = document.querySelectorAll('.tab-content');
    allTabs.forEach(tab => tab.style.display = 'none');

    const allButtons = document.querySelectorAll('.tabs button');
    allButtons.forEach(btn => btn.classList.remove('active'));

    document.getElementById(tabId).style.display = 'block';
    button.classList.add('active');

    if (tabId === 'add-transaction-tab') {
        populateTripDropdown();
    }
}

// Add event listeners to the forms
document.getElementById('add-trip-form').addEventListener('submit', addTrip);
document.getElementById('add-transaction-form').addEventListener('submit', addTransaction);

// Run the main function
main();