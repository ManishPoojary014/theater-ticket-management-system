
const API = '/api/v1/theatre-bookings';
const MIN_SEATS = 1;
const MAX_SEATS = 100;

// Customer name validation
const customerNameInput = document.getElementById('customerName');

customerNameInput.addEventListener('input', function () {
    this.value = this.value
        .replace(/[^a-zA-Z ]/g, '')
        .replace(/^\s+/, '')
        .replace(/ {2,}/g, ' ');
});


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

// API request with error handling
async function request(url, opts = {}) {
    let r;

    try {
        r = await fetch(url, {
            ...opts,
            headers: {
                Accept: 'application/json',
                ...opts.headers
            }
        });
    } catch (error) {
        throw new Error(
            'Unable to connect to the server. Please check whether Spring Boot is running.'
        );
    }

    // Handle HTTP 204 No Content
    if (r.status === 204) {
        if (!r.ok) {
            throw new Error(`Request failed (${r.status})`);
        }
        return null;
    }

    const responseText = await r.text();

    let data = null;

    if (responseText) {
        try {
            data = JSON.parse(responseText);
        } catch {
            data = null;
        }
    }

    if (!r.ok) {
        throw new Error(
            data?.message ||
            data?.error ||
            responseText ||
            `Request failed (${r.status})`
        );
    }

    return data;
}

// Validate booking form
function validateBooking(payload) {
    if (!payload.customerName) {
        return 'Customer name is required.';
    }

    if (!payload.movieName) {
        return 'Movie name is required.';
    }

   if (payload.showDate < localToday) {
    return 'Previous dates are not allowed.';
}

    if (!payload.showTime) {
        return 'Please select a show time.';
    }

    if (
        !Number.isInteger(payload.seatsBooked) ||
        payload.seatsBooked < MIN_SEATS ||
        payload.seatsBooked > MAX_SEATS
    ) {
        return `Seats must be between ${MIN_SEATS} and ${MAX_SEATS}.`;
    }

    return null;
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
                        ${esc(b.seatsBooked)}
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
                        onclick="editBooking(${Number(b.bookingId)})"
                        title="Edit booking">

                        <i class="bi bi-pencil-square"></i>
                    </button>

                    <button
                        class="btn btn-sm btn-outline-danger action-btn"
                        onclick="deleteBooking(${Number(b.bookingId)})"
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
    const price = Number($('ticketPrice').value || 0);

    $('previewPrice').textContent = money(price);
    $('previewSeats').textContent = seats;
    $('previewTotal').textContent = money(seats * price);
}

$('seatsBooked').addEventListener('input', updatePricePreview);
$('ticketPrice').addEventListener('change', updatePricePreview);

// Prevent selecting previous dates
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split('T')[0];

$('showDate').min = localToday;

// Create or update booking
$('bookingForm').addEventListener('submit', async e => {
    e.preventDefault();

    const id = $('bookingId').value;

const payload = {
    customerName: $('customerName').value.trim(),
    movieName: $('movieName').value.trim(),
    showDate: $('showDate').value,
    showTime: $('showTime').value,
    seatsBooked: Number($('seatsBooked').value),
    ticketPrice: Number($('ticketPrice').value)
};

    // Client-side validation
    const validationError = validateBooking(payload);

    if (validationError) {
        message(validationError, 'warning');
        showToast(validationError, 'warning');
        return;
    }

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
        $('ticketPrice').value = b.ticketPrice || 200;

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

// Delete confirmation modal
let selectedDeleteId = null;

const deleteModal = new bootstrap.Modal(
    $('deleteModal')
);

// Open delete confirmation modal
window.deleteBooking = id => {

    const booking = rows.find(
        b => Number(b.bookingId) === Number(id)
    );

    if (!booking) {
        showToast('Booking details not found.', 'error');
        return;
    }

    selectedDeleteId = id;

    // Display booking details
    $('deleteBookingId').textContent = '#' + booking.bookingId;
    $('deleteCustomer').textContent = booking.customerName;
    $('deleteMovie').textContent = booking.movieName;
    $('deleteDate').textContent = booking.showDate;
    $('deleteTime').textContent = booking.showTime;
    $('deleteSeats').textContent = booking.seatsBooked;
    $('deleteAmount').textContent = money(booking.totalAmount);

    // Show modal
    deleteModal.show();
};


// Confirm and delete booking
$('confirmDeleteBtn').onclick = async () => {

    if (selectedDeleteId === null) {
        return;
    }

    const btn = $('confirmDeleteBtn');

    btn.disabled = true;

    btn.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2"></span>
        Deleting...
    `;

    try {

        await request(`${API}/${selectedDeleteId}`, {
            method: 'DELETE'
        });

        deleteModal.hide();

        message('Booking deleted successfully.', 'success');
        showToast('Booking deleted successfully!', 'success');

        selectedDeleteId = null;

        await load();

    } catch (e) {

        message(e.message, 'danger');
        showToast(e.message, 'error');

    } finally {

        btn.disabled = false;

        btn.innerHTML = `
            <i class="bi bi-trash3 me-1"></i>
            Delete Booking
        `;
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

// Generate report URL using URLSearchParams
function generateReportURL(type, value) {
    const params = new URLSearchParams();

    let endpoint;

    if (type === 'date') {
        endpoint = '/reports/date';
        params.set('showDate', value);

    } else if (type === 'movie') {
        endpoint = '/reports/movie';
        params.set('movieName', value);

    } else if (type === 'customer') {
        endpoint = '/reports/customer';
        params.set('customerName', value);

    } else {
        throw new Error('Invalid report type.');
    }

    return `${API}${endpoint}?${params.toString()}`;
}

// Common function to generate reports
async function generateReport(type, value) {
    if (!value) {
        message('Please enter or select a filter value.', 'warning');
        return;
    }

    try {
        const url = generateReportURL(type, value);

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

    if (!value) {
        load();
        $('message').innerHTML = '';
        return;
    }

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
