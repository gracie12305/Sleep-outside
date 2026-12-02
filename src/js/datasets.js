
// Select all list items
const items = document.querySelectorAll('#items li');

// Display each item's dataset information in the console
items.forEach(item => {
    console.log('Name:', item.dataset.name);
    console.log('Category:', item.dataset.category);
    console.log('Color:', item.dataset.color);
});

// Select the details container
const details = document.querySelector('#details');

// Display item details when an item is clicked
items.forEach(item => {
    item.addEventListener('click', () => {
        details.innerHTML = `
      <h2>Item Details</h2>
      <p>Name: ${item.dataset.name}</p>
      <p>Category: ${item.dataset.category}</p>
      <p>Color: ${item.dataset.color}</p>
    `;
    });
});
