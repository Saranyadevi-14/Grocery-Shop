document.addEventListener('DOMContentLoaded', function() {
  var filterToggle = document.getElementById('filterToggle');
  var filterDropdown = document.getElementById('filterDropdown');
  var filterImage = document.getElementById('filterImage');
  var toggleArrow = document.querySelector('.toggle-arrow');

  // Safety check: Ensure all elements exist
  if (filterToggle && filterDropdown && filterImage && toggleArrow) {
    filterToggle.addEventListener('click', function() {
      if (filterDropdown.style.display === 'block') {
        filterDropdown.style.display = 'none';
        filterImage.style.display = 'block';
        toggleArrow.style.transform = 'rotate(0deg)';
      } else {
        filterDropdown.style.display = 'block';
        filterImage.style.display = 'none';
        toggleArrow.style.transform = 'rotate(180deg)';
      }
    });
  }
});
