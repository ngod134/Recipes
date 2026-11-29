const selectElement = document.querySelector('.selected');
const mainDiv = document.querySelector('.main_div');
const recipeDivs = mainDiv.querySelectorAll(':scope > div');

function showSelectedRecipe() {
  const index = selectElement.selectedIndex;

  // Hide all recipe divs, then show only the one matching the selected index
  recipeDivs.forEach((div, i) => {
    div.classList.toggle('visible_element', i === index);
  });
}

// 1. Run when the user changes the dropdown
selectElement.addEventListener('change', showSelectedRecipe);

// 2. Run immediately on page load so "Pho" (your default selected option) is visible right away
showSelectedRecipe();


// 2. Toggle strikethrough when any checkbox inside .main_div is checked/unchecked
mainDiv.addEventListener('change', (event) => {
  if (event.target.type === 'checkbox') {
    const ingredientItem = event.target.nextElementSibling;
    ingredientItem.classList.toggle('strike_through', event.target.checked);
  }
});
