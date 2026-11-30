
const API = '/api/v1/theatre-bookings';
const PRICE = 200;

const $ = id => document.getElementById(id);

let rows = [];

// Show message
function message(text, kind = 'success') {
    const icons = {
        success: 'bi-check-circle-fill',
        danger: 'bi-exclamation-circle-fill',
        warning: 'bi-exclamation-triangle-fill',
        info: 'bi-info-circle-fill'
    };

    $('message').innerHTML = `
        <div class="alert alert-${kind} d-flex align-items-center">
            <i class="bi ${icons[kind] || icons.info} me-2"></i>
            <span>${esc(text)}</span>
        </div>
    `;
}

// Toast notification
function showToast(text, type = 'success') {
    $('toastText').textContent = text;

    $('toastIcon').className =
        'bi me-2 ' +
        (type === 'success'
            ? 'bi-check-circle-fill success'
            : type === 'warning'
                ? 'bi-exclamation-triangle-fill warning'
                : 'bi-exclamation-circle-fill error');

    const toast = new bootstrap.Toast($('appToast'), {
        delay: 3000
    });

    toast.show();
}

// Format money
function money(n) {
    return '₹' + Number(n || 0).toLocaleString('en-IN', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
}

// Escape HTML
function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));
}

// API request
async function request(url, opts = {}) {
    const r = await fetch(url, opts);

    if (r.status === 204) {
        return null;
    }

    let data;

    try {
        data = await r.json();
    } catch {
        data = null;
    }

    if (!r.ok) {
        throw new Error(
            data?.message ||
            data?.error ||
            `Request failed (${r.status})`
        );
    }

    return data;
}

// Render booking table
function render(data) {
    rows = data || [];

    const searchValue = $('tableSearch').value.trim().toLowerCase();

    const filteredRows = rows.filter(b => {
        const text = [
            b.bookingId,
            b.customerName,
            b.movieName,
            b.showDate,
            b.showTime,
            b.seatsBooked,
            b.totalAmount
        ].join(' ').toLowerCase();

        return text.includes(searchValue);
    });

    $('bookingRows').innerHTML = filteredRows.length
        ? filteredRows.map(b => `
            <tr>
                <td>
                    <span class="booking-id">#${b.bookingId}</span>
                </td>

                <td>
                    <strong>${esc(b.customerName)}</strong>
                </td>

                <td>
                    <span class="movie-badge">
                        <i class="bi bi-film me-1"></i>
                        ${esc(b.movieName)}
                    </span>
                </td>

                <td>
                    ${esc(b.showDate)}
                    <br>
                    <small class="text-muted">
                        <i class="bi bi-clock me-1"></i>
                        ${esc(b.showTime)}
                    </small>
                </td>

                <td>
                    <span class="badge bg-light text-primary border">
                        ${b.seatsBooked}
                    </span>
                </td>

                <td>
                    <strong class="text-success">
                        ${money(b.totalAmount)}
                    </strong>
                </td>

                <td class="text-nowrap">
                    <button
                        class="btn btn-sm btn-outline-primary action-btn me-1"
                        onclick="editBooking(${b.bookingId})"
                        title="Edit booking">

                        <i class="bi bi-pencil-square"></i>
                    </button>

                    <button
                        class="btn btn-sm btn-outline-danger action-btn"
                        onclick="deleteBooking(${b.bookingId})"
                        title="Delete booking">

                        <i class="bi bi-trash3"></i>
                    </button>
                </td>
            </tr>
        `).join('')

        : `
            <tr>
                <td colspan="7" class="text-center py-5">
                    <div class="text-muted">
                        <i class="bi bi-inbox fs-2 d-block mb-2"></i>
                        No bookings found.
                    </div>
                </td>
            </tr>
        `;

    // Statistics
    $('count').textContent = rows.length;

    $('tickets').textContent = rows.reduce(
        (sum, b) => sum + Number(b.seatsBooked || 0),
        0
    );

    $('revenue').textContent = money(
        rows.reduce(
            (sum, b) => sum + Number(b.totalAmount || 0),
            0
        )
    );

    $('tableCount').textContent =
        filteredRows.length + ' booking(s) displayed';
}

// Load all bookings
async function load() {
    try {
        const data = await request(API);
        render(data);

    } catch (e) {
        message(e.message, 'danger');

        $('bookingRows').innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger py-4">
                    Unable to load bookings.
                </td>
            </tr>
        `;
    }
}

// Calculate price preview
function updatePricePreview() {
    const seats = Number($('seatsBooked').value || 0);

    $('previewSeats').textContent = seats;
    $('previewTotal').textContent = money(seats * PRICE);
}

$('seatsBooked').addEventListener('input', updatePricePreview);

// Create or update booking
$('bookingForm').addEventListener('submit', async e => {
    e.preventDefault();

    const id = $('bookingId').value;

    const payload = {
        customerName: $('customerName').value.trim(),
        movieName: $('movieName').value.trim(),
        showDate: $('showDate').value,
        showTime: $('showTime').value,
        seatsBooked: Number($('seatsBooked').value)
    };

    const saveBtn = $('saveBtn');

    saveBtn.disabled = true;

    saveBtn.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2"></span>
        Saving...
    `;

    try {
        await request(
            id ? `${API}/${id}` : API,
            {
                method: id ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            }
        );

        const successText = id
            ? 'Booking updated successfully!'
            : 'Booking created successfully!';

        message(successText, 'success');
        showToast(successText, 'success');

        resetForm();

        // Clear report filters and show all bookings
        clearFilters(false);
        await load();

    } catch (err) {
        message(err.message, 'danger');
        showToast(err.message, 'error');

    } finally {
        saveBtn.disabled = false;

        saveBtn.innerHTML = `
            <i class="bi bi-check-circle me-2"></i>
            ${$('bookingId').value ? 'Update Booking' : 'Save Booking'}
        `;
    }
});

// Edit booking
window.editBooking = async id => {
    try {
        const b = await request(`${API}/${id}`);

        $('bookingId').value = b.bookingId;
        $('customerName').value = b.customerName;
        $('movieName').value = b.movieName;
        $('showDate').value = b.showDate;
        $('showTime').value = b.showTime;
        $('seatsBooked').value = b.seatsBooked;

        $('formTitle').textContent = 'Edit Booking';

        $('saveBtn').innerHTML = `
            <i class="bi bi-pencil-square me-2"></i>
            Update Booking
        `;

        $('cancelEdit').classList.remove('d-none');

        updatePricePreview();

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        message(`Editing booking #${id}`, 'info');

    } catch (e) {
        message(e.message, 'danger');
    }
};

// Delete booking
window.deleteBooking = async id => {
    if (!confirm(`Are you sure you want to delete booking #${id}?`)) {
        return;
    }

    try {
        await request(`${API}/${id}`, {
            method: 'DELETE'
        });

        message('Booking deleted successfully.', 'success');
        showToast('Booking deleted successfully!', 'success');

        await load();

    } catch (e) {
        message(e.message, 'danger');
        showToast(e.message, 'error');
    }
};

// Reset booking form
function resetForm() {
    $('bookingForm').reset();

    $('bookingId').value = '';

    $('formTitle').textContent = 'Create Booking';

    $('saveBtn').innerHTML = `
        <i class="bi bi-check-circle me-2"></i>
        Save Booking
    `;

    $('cancelEdit').classList.add('d-none');

    updatePricePreview();
}

// Cancel edit
$('cancelEdit').onclick = () => {
    resetForm();
    $('message').innerHTML = '';
};

// Refresh
$('refresh').onclick = () => {
    load();
    showToast('Bookings refreshed.', 'success');
};

// Clear all report filters
function clearFilters(showMessage = true) {
    $('dateFilter').value = '';
    $('movieFilter').value = '';
    $('customerFilter').value = '';
    $('tableSearch').value = '';

    if (showMessage) {
        message('All filters cleared. Showing all bookings.', 'success');
    }
}

// Reset All button
$('resetBtn').onclick = async () => {
    clearFilters();

    await load();
};

// Common function to generate reports
async function generateReport(type, value) {
    if (!value) {
        message('Please enter or select a filter value.', 'warning');
        return;
    }

    let url;

    if (type === 'date') {
        url = `${API}/reports/date?showDate=${encodeURIComponent(value)}`;

    } else if (type === 'movie') {
        url = `${API}/reports/movie?movieName=${encodeURIComponent(value)}`;

    } else if (type === 'customer') {
        url = `${API}/reports/customer?customerName=${encodeURIComponent(value)}`;
    }

    try {
        const data = await request(url);

        render(data);

        message('Report generated successfully.', 'success');
        showToast('Report generated successfully!', 'success');

    } catch (e) {
        message(e.message, 'danger');
        showToast(e.message, 'error');
    }
}

// Search by Date
$('dateSearchBtn').onclick = () => {
    const value = $('dateFilter').value;
    generateReport('date', value);
};

// Search by Movie
$('movieSearchBtn').onclick = () => {
    const value = $('movieFilter').value.trim();
    generateReport('movie', value);
};

// Search by Customer
$('customerSearchBtn').onclick = () => {
    const value = $('customerFilter').value.trim();
    generateReport('customer', value);
};

// Search currently displayed bookings
$('tableSearch').addEventListener('input', () => {
    render(rows);
});

// Initial load
updatePricePreview();
load();
