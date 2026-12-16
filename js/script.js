
document.addEventListener("DOMContentLoaded", () => {

    const whatsappNumber = "22383166821";

    const productDetails = {
        "01": "Mocassin classique Penny Loafer en cuir d'apparence lisse, de couleur marron chocolat. Un modèle intemporel et raffiné.",
        "02": "Mocassin hybride noir associant le style Penny Loafer à une inspiration sneaker. Un design original entre élégance et modernité.",
        "03": "Richelieu hybride noir bi-matière avec des détails à effet crocodile. Une chaussure au design distinctif.",
        "04": "Derby noir en cuir d'apparence grainée, avec bout droit et semelle crantée. Un style affirmé et contemporain.",
        "05": "Derby marron patiné en cuir d'apparence grainée, doté d'une semelle crantée. Une finition chaleureuse et élégante.",
        "06": "Mocassin Chunky Penny Loafer noir avec une semelle épaisse et crantée. Un style moderne et audacieux.",
        "07": "Bottine basse Chukka noire en cuir d'apparence grainée. Un modèle urbain et sobre.",
        "08": "Richelieu hybride noir avec quartiers tressés et semelle blanche. Un mélange original de style classique et sportif.",
        "09": "Richelieu hybride marron cognac avec finition patinée et semelle blanche. Un modèle au caractère distinctif.",
        "10": "Richelieu hybride noir avec détails à effet alligator et semelle blanche. Un design moderne et travaillé.",
        "11": "Mocassin Penny Loafer noir avec semelle crantée. Une silhouette classique revisitée.",
        "12": "Mocassin Penny Loafer noir en cuir d'apparence grainée avec semelle crantée. Un style élégant et texturé.",
        "13": "Chaussure Double Monk noire avec deux boucles métalliques et cuir d'apparence grainée. Un modèle de caractère.",
        "14": "Derby de ville Lorenzo noir avec perforations décoratives et médaillon. Un modèle élégant et raffiné.",
        "15": "Mocassin classique Penny Loafer noir en cuir d'apparence lisse. L'élégance dans la simplicité."
    };

    const productCards = document.querySelectorAll(".product-card");

    productCards.forEach((card) => {

        const productId = card.dataset.productId;
        const productNameElement = card.querySelector("h3");
        const productInfo = card.querySelector(".product-info");

        if (!productId || !productNameElement || !productInfo) {
            console.error("Carte produit incomplète :", card);
            return;
        }

        const productName = productNameElement.textContent.trim();

        // Nettoyer les anciens boutons générés
        productInfo.querySelectorAll(
            ".info-button, .product-details, .whatsapp-button"
        ).forEach(element => element.remove());

        // Retirer l'ancienne description courte
        const oldDescription = productInfo.querySelector("p");
        if (oldDescription) {
            oldDescription.remove();
        }

        // DESCRIPTION DÉTAILLÉE
        const details = document.createElement("div");
        details.className = "product-details";
        details.hidden = true;

        const description = document.createElement("p");
        description.textContent = productDetails[productId] ||
            "Contactez-nous pour plus d'informations sur ce modèle.";

        details.appendChild(description);

        // BOUTON PLUS DE DÉTAILS
        const infoButton = document.createElement("button");
        infoButton.type = "button";
        infoButton.className = "info-button";
        infoButton.textContent = "Plus de détails";
        infoButton.setAttribute("aria-expanded", "false");

        infoButton.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();

            const isHidden = details.hidden;

            details.hidden = !isHidden;

            infoButton.textContent = isHidden
                ? "Moins de détails"
                : "Plus de détails";

            infoButton.setAttribute(
                "aria-expanded",
                String(isHidden)
            );
        });

        // BOUTON WHATSAPP
        const orderButton = document.createElement("a");
        orderButton.className = "whatsapp-button";
        orderButton.target = "_blank";
        orderButton.rel = "noopener noreferrer";

        // MESSAGE AUTOMATIQUE
        const message =
            `Bonjour Monsieur Mariko,\n\n` +
            `Je suis intéressé(e) par le modèle ${productName} (Modèle ${productId}).\n\n` +
            `S'il vous plaît, quel est le prix de cette paire ? Est-elle disponible ? Quel est le délai de livraison ?\n\n` +
            `Proposez-vous une garantie de trois ans en cas d'inconfort ?\n\n` +
            `Merci pour votre réponse.`;

        orderButton.href =
            "https://api.whatsapp.com/send?phone=" +
            whatsappNumber +
            "&text=" +
            encodeURIComponent(message);

        orderButton.setAttribute(
            "aria-label",
            `Commander ${productName} sur WhatsApp`
        );

        orderButton.innerHTML = `
            <svg viewBox="0 0 24 24" width="21" height="21"
                 fill="currentColor" aria-hidden="true">
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.16 1.6 5.97L.05 24l6.25-1.64a11.9 11.9 0 0 0 5.78 1.48h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.5-8.43ZM12.09 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89a9.83 9.83 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.5 1.69.64.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/>
            </svg>
            <span>Commander</span>
        `;

        orderButton.addEventListener("click", (event) => {
            event.stopPropagation();
        });

        // ORDRE D'AFFICHAGE
        productInfo.appendChild(infoButton);
        productInfo.appendChild(details);
        productInfo.appendChild(orderButton);

    });

    console.log("MARIKO'S SERVICES : fonctionnalités chargées.");

});
