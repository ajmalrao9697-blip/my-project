// Inventory management module
let inventory = [];
let currentId = null;
let isEditing = false;

// DOM elements
const form = document.getElementById('inventoryForm');
const tableBody = document.querySelector('#inventoryTable tbody');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');

// Form submit handler
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validate inputs
    const name = document.getElementById('itemName').value.trim();
    const category = document.getElementById('itemCategory').value;
    const quantity = document.getElementById('itemQuantity').value;
    
    let isValid = true;
    
    if (name === '') {
        document.getElementById('nameError').textContent = 'Item name is required';
        isValid = false;
    } else {
        document.getElementById('nameError').textContent = '';
    }
    
    if (quantity === '' || parseInt(quantity) < 1) {
        document.getElementById('quantityError').textContent = 'Quantity must be at least 1';
        isValid = false;
    } else {
        document.getElementById('quantityError').textContent = '';
    }
    
    if (!isValid) return;
    
    // Create or update item
    const item = {
        id: isEditing ? currentId : Date.now().toString(),
        name: name,
        category: category,
        quantity: parseInt(quantity)
    };
    
    if (isEditing) {
        // Update existing item
        const index = inventory.findIndex(i => i.id === currentId);
        if (index !== -1) {
            inventory[index] = item;
        }
        resetForm();
    } else {
        // Add new item
        inventory.push(item);
    }
    
    renderInventory();
    form.reset();
});

// Cancel button handler
cancelBtn.addEventListener('click', resetForm);

// Search and filter handlers
searchInput.addEventListener('input', renderInventory);
categoryFilter.addEventListener('change', renderInventory);

// Render inventory table with search and filter
function renderInventory() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    
    const filteredItems = inventory.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === '' || item.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
    
    tableBody.innerHTML = '';
    
    if (filteredItems.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = `<td colspan="5" style="text-align:center;">No items found</td>`;
        tableBody.appendChild(row);
        return;
    }
    
    filteredItems.forEach(item => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.category}</td>
            <td>${item.quantity}</td>
            <td>
                <button class="edit-btn" data-id="${item.id}">Edit</button>
                <button class="delete-btn danger" data-id="${item.id}">Delete</button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
    
    // Add event listeners to edit and delete buttons
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', handleEdit);
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', handleDelete);
    });
}

// Edit item handler
function handleEdit(e) {
    const id = e.target.getAttribute('data-id');
    const item = inventory.find(i => i.id === id);
    
    if (item) {
        document.getElementById('itemId').value = item.id;
        document.getElementById('itemName').value = item.name;
        document.getElementById('itemCategory').value = item.category;
        document.getElementById('itemQuantity').value = item.quantity;
        
        currentId = item.id;
        isEditing = true;
        submitBtn.textContent = 'Update Item';
        cancelBtn.classList.remove('hidden');
    }
}

// Delete item handler
function handleDelete(e) {
    const id = e.target.getAttribute('data-id');
    if (confirm('Are you sure you want to delete this item?')) {
        inventory = inventory.filter(item => item.id !== id);
        renderInventory();
        
        if (currentId === id) {
            resetForm();
        }
    }
}

// Reset form to add new item state
function resetForm() {
    form.reset();
    isEditing = false;
    submitBtn.textContent = 'Add Item';
    cancelBtn.classList.add('hidden');
    currentId = null;
    document.getElementById('nameError').textContent = '';
    document.getElementById('quantityError').textContent = '';
}

// Initialize with some sample data
inventory = [
    { id: '1', name: 'Laptop', category: 'Electronics', quantity: 10 },
    { id: '2', name: 'T-Shirt', category: 'Clothing', quantity: 50 },
    { id: '3', name: 'Coffee', category: 'Food', quantity: 100 }
];

// Initial render
renderInventory();