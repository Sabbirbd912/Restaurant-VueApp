<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const tableId = route.params.id; // Get the ID of the table to edit

const baseUrl = `http://sabbirbd.intelsofts.com/restaurant/public/api/`;
const endpoint = `tables/${tableId}`; // Endpoint for fetching and updating a single table

const table = ref({
  id: tableId, // Ensure ID is part of the table object for clarity
  name: '',
  seats: null, // Initialize seats as null or a number
  status: 0,   // Initialize status (0 for available, 1 for occupied)
  photo: '',   // To store the existing photo URL (full URL from API)
});

const file = ref(null); // For new file upload
const successMessage = ref('');
const errorMessage = ref('');

// Fetch table data on component mount
onMounted(async () => {
  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Table not found.');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    let fetchedTable = await response.json();
    // Merge fetched data into the reactive table object
    table.value = { ...table.value, ...fetchedTable };
    console.log("Fetched Table:", table.value);

  } catch (err) {
    console.error('Fetch Error:', err);
    errorMessage.value = 'Failed to load table data: ' + err.message;
  }
});

function handleFile(event) {
  file.value = event.target.files[0];
}

async function submitTable() {
  // Clear previous messages
  successMessage.value = '';
  errorMessage.value = '';

  const formData = new FormData();
  formData.append('name', table.value.name);
  formData.append('seats', table.value.seats);
  formData.append('status', table.value.status); // Send the numeric status

  if (file.value) {
    formData.append('photo', file.value); // New image file
  }

  // Laravel/PHP APIs often expect _method PUT for updates via POST for FormData
  // This is crucial when sending files with PUT/PATCH
  formData.append('_method', 'PUT'); // Or 'PATCH' depending on your backend API

  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: 'POST', // Use POST with _method PUT/PATCH for FormData
      body: formData,
    });

    const result = await response.json();

    if (response.ok) {
      successMessage.value = result.message || 'Table updated successfully!';
      // Optionally update the displayed photo if a new one was uploaded
      // Assuming your API returns the new full photo URL (e.g., result.photo)
      if (result.photo) {
        table.value.photo = result.photo; // Update with the new full URL
      }
      file.value = null; // Clear the selected file

      // Optionally reset the file input visually
      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) {
        fileInput.value = '';
      }

    } else {
      errorMessage.value = result.message || 'Failed to update table.';
      // Display validation errors if any
      if (result.errors) {
        for (const key in result.errors) {
          errorMessage.value += `\n${key}: ${result.errors[key].join(', ')}`;
        }
      }
    }
  } catch (error) {
    errorMessage.value = 'An error occurred: ' + error.message;
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h1>Edit Table</h1>
      <router-link to="/tables" class="btn btn-secondary">
        Back to Tables
      </router-link>
    </div>

    <div v-if="successMessage" class="alert alert-success alert-dismissible fade show" role="alert">
      {{ successMessage }}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
    <div v-if="errorMessage" class="alert alert-danger alert-dismissible fade show" role="alert">
      {{ errorMessage }}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>

    <form @submit.prevent="submitTable" class="needs-validation" novalidate>
      <div class="mb-3">
        <label for="name" class="form-label">Table Name</label>
        <input
          v-model="table.name"
          type="text"
          class="form-control"
          id="name"
          name="name"
          required
        />
        <div class="invalid-feedback">
          Please provide a table name.
        </div>
      </div>

      <div class="mb-3">
        <label for="seats" class="form-label">Number of Seats</label>
        <input
          v-model.number="table.seats" type="number"
          class="form-control"
          id="seats"
          name="seats"
          required
          min="1"
        />
        <div class="invalid-feedback">
          Please provide the number of seats.
        </div>
      </div>

      <div class="mb-3">
        <label for="status" class="form-label">Status</label>
        <select
          v-model.number="table.status" class="form-select"
          id="status"
          name="status"
          required
        >
          <option :value="0">Available</option>
          <option :value="1">Occupied</option>
        </select>
        <div class="invalid-feedback">
          Please select a status for the table.
        </div>
      </div>

      <div class="mb-3">
        <label for="photo" class="form-label">Current Photo</label>
        <div class="mb-2">
          <img
            v-if="table.photo"
            :src="table.photo" alt="Current Table Photo"
            class="img-thumbnail"
            style="width: 150px; height: 150px; object-fit: cover;"
          />
          <span v-else class="text-muted">No photo available.</span>
        </div>

        <label for="newPhoto" class="form-label">Upload New Photo (Optional)</label>
        <input
          type="file"
          class="form-control"
          id="newPhoto"
          name="photo"
          @change="handleFile"
          accept="image/*"
        />
        <div class="form-text">
          Select a new image to replace the current one.
        </div>
      </div>

      <div class="d-grid gap-2">
        <button type="submit" class="btn btn-primary btn-lg">
          Update Table
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
/* Optional: Add custom styles if needed */
.img-thumbnail {
  border-radius: 0.25rem;
}
</style>