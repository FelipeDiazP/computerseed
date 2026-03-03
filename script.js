// Poner año actual en el footer
document.getElementById('year').textContent = new Date().getFullYear();

// Manejo de formulario
document.querySelectorAll('#contact-form').forEach(form => {
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const telefono = form.telefono.value.trim();
    const service = form.dataset.service;

    // Validación simple
    let valid = true;
    form.querySelectorAll('.error').forEach(el => el.textContent = '');
    if(!nombre) { form.querySelector('[data-error-for="nombre"]').textContent = 'Campo obligatorio'; valid=false; }
    if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { form.querySelector('[data-error-for="email"]').textContent = 'Email inválido'; valid=false; }
    if(!telefono) { form.querySelector('[data-error-for="telefono"]').textContent = 'Campo obligatorio'; valid=false; }

    if(!valid) return;

    // Guardar lead en localStorage
    const leads = JSON.parse(localStorage.getItem('computerseed_leads')||'[]');
    leads.push({nombre,email,telefono,service,date:new Date().toISOString()});
    localStorage.setItem('computerseed_leads', JSON.stringify(leads));

    form.reset();
    form.querySelector('#form-msg').textContent = '¡Gracias! Hemos recibido tus datos y pronto nos contactaremos.';
  });
});