// Visa dagens datum i footern
document.addEventListener('DOMContentLoaded', function() {
    const dateElement = document.getElementById('date');
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    dateElement.textContent = now.toLocaleDateString('sv-SE', options);
});

// Lägg till lite interaktivitet
console.log('🎉 Hemsidan är laddad! Välkommen!');
