// sw.js - Service Worker para notificaciones push
self.addEventListener('install', function(event) {
    event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', function(event) {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('push', function(event) {
    if (!event.data) return;
    
    const data = event.data.json();
    const options = {
        body: data.body,
        icon: '/icon-192x192.png', // Reemplaza con la ruta a tu icono
        badge: '/badge-72x72.png', // Reemplaza con la ruta a tu badge
        tag: data.tag || 'habit-reminder',
        requireInteraction: true,
        actions: [
            {
                action: 'complete',
                title: 'Completar'
            },
            {
                action: 'snooze',
                title: 'Posponer'
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification(data.title, options)
    );
});

self.addEventListener('notificationclick', function(event) {
    event.notification.close();
    
    if (event.action === 'complete') {
        // Aquí podrías enviar un mensaje a la aplicación para marcar el hábito como completado
        console.log('Hábito completado desde la notificación');
    } else if (event.action === 'snooze') {
        // Posponer la notificación por 10 minutos
        setTimeout(() => {
            self.registration.showNotification(
                event.notification.title,
                event.notification.options
            );
        }, 10 * 60 * 1000); // 10 minutos
    } else {
        // Abrir la aplicación cuando se hace clic en la notificación
        event.waitUntil(
            clients.openWindow('/') // Reemplaza con la URL de tu aplicación
        );
    }
});