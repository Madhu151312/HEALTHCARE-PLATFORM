async function loadComponent(id, file) {
  const html = await fetch(file);

  document.getElementById(id).innerHTML = await html.text();
}

window.onload = async () => {
  if (document.getElementById("sidebar"))
    await loadComponent("sidebar", "components/sidebar.html");

  if (document.getElementById("header"))
    await loadComponent("header", "components/header.html");
};
