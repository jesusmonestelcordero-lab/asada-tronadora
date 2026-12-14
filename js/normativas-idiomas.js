// Traduce atributos accesibles de imágenes; el diccionario de texto lo gestiona traducciones.js.
(function () {
  const traducciones = {
    "Derechos y obligaciones del servicio": "Service Rights and Obligations",
    "Manipulación exclusiva de la red": "Authorized Handling of the Water Network",
    "Acueductos, alcantarillado e hidrantes": "Water Supply, Sewerage and Fire Hydrants",
    "Manipulación de la red y gestión comercial": "Water Network Operations and Customer Management",
    "Ubicación de conexiones de agua": "Location of Water Connections",
    "Reglamento del servicio de agua": "Water Service Regulations",
    "Conozcamos nuestras reglas": "Understanding Our Rules",
    "Prioridad del consumo humano": "Priority for Human Consumption",
    "Fuentes públicas y salud pública": "Public Water Sources and Public Health",
    "Causas de suspensión del servicio": "Reasons for Service Suspension",
    "Reglamento sobre fugas internas": "Internal Leak Regulations",
    "Reglamento de prestación de servicios 2026": "2026 Service Provision Regulations",
    "Normativa de ARESEP y reglamento de ASADAS": "ARESEP Rules and ASADA Regulations",
    "Inspección y facturación por fugas internas": "Inspection and Billing for Internal Leaks",
    "Requisitos y condiciones para arreglos de pago 2026": "2026 Payment Arrangement Requirements and Conditions",
    "Traslado de medidor o solicitud de nuevo servicio": "Meter Relocation or New Service Request",
    "Información sobre recibos y pagos": "Billing and Payment Information",
    "Tipos de usuarios de la ASADA": "Types of ASADA Customers",
    "Arreglos de pago": "Payment Arrangements",
    "Información de contacto de la ASADA": "ASADA Contact Information",
    "Fuentes hídricas y tanques": "Water Sources and Storage Tanks",
    "El recorrido del agua potable": "The Journey of Drinking Water",
    "Instalación de fuentes públicas": "Installation of Public Water Outlets",
    "Comunicado institucional": "Official Announcement",
    "Horarios de atención de la ASADA": "ASADA Office Hours"
  };
  const imgs = [...document.querySelectorAll('.normativa-card img')];
  imgs.forEach(img => { img.dataset.originalAlt = img.alt; });
  function update() {
    const en = document.documentElement.lang === 'en';
    imgs.forEach(img => {
      const label = en ? (traducciones[img.dataset.originalAlt] || img.dataset.originalAlt) : img.dataset.originalAlt;
      img.alt = label;
      img.setAttribute('aria-label', (en ? 'Enlarge: ' : 'Ampliar: ') + label);
    });
    const visor = document.getElementById('visorNormativa');
    visor.setAttribute('aria-label', en ? 'Enlarged image' : 'Imagen ampliada');
    document.getElementById('cerrarVisor').setAttribute('aria-label', en ? 'Close image' : 'Cerrar imagen');
    document.getElementById('imagenAmpliada').alt = en ? 'Enlarged image' : 'Imagen ampliada';
    document.title = (en ? 'Regulations' : 'Normativas') + ' | ASADA Tronadora';
  }
  document.querySelectorAll('.language-btn').forEach(button => button.addEventListener('click', update));
  update();
})();
