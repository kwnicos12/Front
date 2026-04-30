document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('absenceForm');
  const btn = document.getElementById('btnSubmit');
  const msg = document.getElementById('msg');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const fields = {
      name: 'name',
      studentId: 'studentId',
      email: 'email',
      reason: 'reason',
      chatId: 'chatId',
      fileUrl: 'fileUrl'
    };

    const data = {};
    const missing = [];

    for (const [key, id] of Object.entries(fields)) {
      const value = document.getElementById(id).value.trim();
      if (!value) missing.push(id);
      data[key] = value;
    }

    if (missing.length) {
      msg.className = 'msg err';
      msg.textContent = 'Faltan campos obligatorios: ' + missing.join(', ');
      msg.style.display = 'block';
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Procesando...';
    msg.style.display = 'none';

    try {
      const response = await fetch('https://nicolasito.app.n8n.cloud/webhook-test/absence-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: data })
      });

      const result = await response.json();

      if (response.ok) {
        msg.className = 'msg ok';
        msg.textContent = 'Solicitud enviada. ID: ' + (result.requestId || 'procesando...');
        msg.style.display = 'block';
        form.reset();
      } else {
        throw new Error(result.message || 'Error del servidor');
      }
    } catch (error) {
      msg.className = 'msg err';
      msg.textContent = 'Error: ' + error.message;
      msg.style.display = 'block';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Enviar solicitud';
    }
  });
});