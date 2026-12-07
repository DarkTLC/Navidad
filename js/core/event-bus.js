// ======================================
// EVENT BUS - COMUNICACION ENTRE MODULOS
// ======================================
(() => {
    const listeners = new Map();

    function on(eventName, callback) {
        if (typeof eventName !== "string" || typeof callback !== "function") {
            return () => {};
        }

        if (!listeners.has(eventName)) listeners.set(eventName, new Set());
        listeners.get(eventName).add(callback);

        return () => off(eventName, callback);
    }

    function off(eventName, callback) {
        const callbacks = listeners.get(eventName);
        if (!callbacks) return;
        callbacks.delete(callback);
        if (callbacks.size === 0) listeners.delete(eventName);
    }

    function emit(eventName, detail = {}) {
        const callbacks = listeners.get(eventName);
        if (!callbacks) return;

        [...callbacks].forEach(callback => {
            try {
                callback(detail);
            } catch (error) {
                console.error(`Error en el evento "${eventName}":`, error);
            }
        });
    }

    window.AdventEvents = { on, off, emit };
})();
