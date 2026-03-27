
document.addEventListener('DOMContentLoaded', () => {
    const shareBtn = document.getElementById('shareBtn');

    if (shareBtn) {
        shareBtn.addEventListener('click', async (e) => {
            e.preventDefault();

            const shareData = {
                title: 'Luciana Carabajal | QA Engineer',
                text: 'Mirá mi página.',
                url: window.location.href 
            };

            try {
                if (navigator.share) {
                    await navigator.share(shareData);
                    console.log('Éxito')
                } else {
                    
                    await navigator.clipboard.writeText(window.location.href);
                    alert("¡Enlace copiado al portapapeles!");
                }
            } catch (err) {
                console.log('Error al compartir:', err);
            }
        });
    }
});