/* LE POULS DES NATIONS · démarrage, une fois toutes les données chargées */
(() => { const go = () => window.MV.boot(); if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); })();
