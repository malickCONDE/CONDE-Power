// Menu mobile
document.getElementById('menu-toggle').addEventListener('click', function() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
});

// Données des annonces (simulées - en pratique, viendraient d'une API)
const annonces = [
    {
        id: 1,
        titre: "Appartement lumineux - Conakry 10ème",
        type: "Appartement",
        prix: 2.000000,
        surface: 45,
        chambres: 2,
        ville: "Conakry",
        codePostal: "75010",
        description: "Bel appartement de 45m² avec deux chambres, cuisine équipée et proche transports.",
        photo: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 2,
        titre: "Studio étudiant - Conakry",
        type: "Studio",
        prix: 450.000,
        surface: 25,
        chambres: 1,
        ville: "Conakry",
        codePostal: "69007",
        description: "Studio parfait pour étudiant, meublé, à 5 minutes de la fac sonfonia.",
        photo: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 3,
        titre: "Maison avec jardin - kankan",
        type: "Maison",
        prix: 2.000000 ,
        surface: 90,
        chambres: 3,
        ville: "Kqnkan",
        codePostal: "33000",
        description: "Maison de caractère avec grand jardin, idéal pour famille.",
        photo: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    }
];

// Afficher les annonces
function afficherAnnonces() {
    const container = document.getElementById('annonces-container');
    container.innerHTML = '';

    annonces.forEach(annonce => {
        const annonceElement = document.createElement('div');
        annonceElement.className = 'bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow';
        annonceElement.innerHTML = `
            <img src="${annonce.photo}" alt="${annonce.titre}" class="w-full h-48 object-cover">
            <div class="p-4">
                <div class="flex justify-between items-start">
                    <h3 class="text-xl font-bold">${annonce.titre}</h3>
                    <span class="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded">${annonce.type}</span>
                </div>
                <p class="text-gray-600 mt-2">${annonce.ville} (${annonce.codePostal})</p>
                <div class="mt-4 flex justify-between items-center">
                    <div>
                        <span class="text-2xl font-bold text-blue-600">${annonce.prix}GNF</span>
                        <span class="text-gray-500">/mois</span>
                    </div>
                    <div class="text-sm text-gray-500">
                        <span>${annonce.surface}m²</span>
                        <span class="mx-2">•</span>
                        <span>${annonce.chambres} chambre(s)</span>
                    </div>
                </div>
                <p class="mt-4 text-gray-700 line-clamp-2">${annonce.description}</p>
                <button class="mt-4 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors">
                    Voir les détails
                </button>
            </div>
        `;
        container.appendChild(annonceElement);
    });
}

// Gestion du formulaire de recherche
document.getElementById('search-form').addEventListener('submit', function(e) {
    e.preventDefault();
    // Ici, vous pourriez filtrer les annonces en fonction des critères
    // Pour l'instant, on recharge juste toutes les annonces
    afficherAnnonces();
});

// Charger les annonces au démarrage
document.addEventListener('DOMContentLoaded', afficherAnnonces);