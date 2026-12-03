// 1. Grab the HTML elements
const submitBtn = document.getElementById('submit-btn');
const reviewInput = document.getElementById('review-input');
const reviewsList = document.getElementById('reviews-list');

// 2. Listen for the button click
submitBtn.addEventListener('click', function(event) {
    event.preventDefault(); // Prevents default link behavior if needed
    
    const reviewText = reviewInput.value.trim(); // Get text and remove accidental extra spacing
    
    // 3. Validation: Don't submit if the input is empty
    if (reviewText === "") {
        alert("Please write a review before submitting!");
        return;
    }
    
    // 4. Create a new div element for the card
    const newCard = document.createElement('div');
    newCard.className = 'card';
    
    // 5. Inject your exact HTML template using template literals
    newCard.innerHTML = `
        <header class="card-header">
            <p class="card-header-title">
                Your Review
            </p>
        </header>
        <div class="card-content">
            <div class="content">
                <p>${reviewText}</p>
            </div>
        </div>
    `;
    
    // 6. Add the new card to the top of the reviews list
    reviewsList.prepend(newCard); 
    // Note: Use 'reviewsList.appendChild(newCard);' instead if you want new reviews at the bottom.
    
    // 7. Clear the input bar for the next review
    reviewInput.value = "";
});
