function updateProduction() {
  const production = document.getElementById('produced');
  const currentValue = Number.parseInt(production.textContent, 10);
  production.textContent = currentValue + 10;
  alert('Production updated successfully!');
}
