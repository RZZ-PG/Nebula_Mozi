document.addEventListener("DOMContentLoaded", () => {
    
    // --- 11. FELADAT: HÍRLEVÉL FELIRATKOZÁS ---
    const feliratkozasGomb = document.getElementById("button-newsletter");
    const emailMezo = document.getElementById("email"); // A HTML-edben id="email" van megadva
    const adatkezelesiCheck = document.getElementById("adatkezelesiInput");

    // Definiáljuk a függvényt, amit a gomb hív meg
    const feliratkozasProcess = () => {
        let emailCim = emailMezo.value.trim();
        const adatvedelemElfogadva = adatkezelesiCheck.checked;

        // 1. Ellenőrzés: Üres mező
        if (emailCim === "") {
            alert("Kérlek, add meg az e-mail-címed.");
            return;
        }

        // 2. Ellenőrzés: Checkbox nincs bepipálva
        if (!adatvedelemElfogadva) {
            alert("Kérlek, fogadd el az adatvédelmi szabályzatot.");
            return;
        }

        // 3. Adat előkészítése (ha üres, a feladat szerinti példa adatot küldi)
        const kuldendoAdat = {
            email: emailCim || "kovacs.andrea@mail.com"
        };

        // 4. REST kérés (POST)
        fetch("/api/hirlevel", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(kuldendoAdat)
        })
        .then(response => {
            if (response.status === 200) {
                // Sikeres küldés (200-as státuszkód)
                emailMezo.value = ""; // Mező ürítése
                alert("Köszönjük, hogy feliratkoztál!");
            } else {
                // Ha nem 200, akkor valami hiba történt a szerveren
                console.error("Szerver hiba történt.");
            }
        })
        .catch(error => {
            console.error("Hiba a hálózati kérés során:", error);
        });
    };

    // Eseménykezelő hozzáadása a gombhoz
    if (feliratkozasGomb) {
        feliratkozasGomb.addEventListener("click", feliratkozasProcess);
    }


    // --- 12. FELADAT: BACK-TO-TOP GOMB LÁTHATÓSÁGA ---
    const backToTopButton = document.getElementById("back-to-top");

    window.onscroll = function() {
        scrollFunction();
    };

    function scrollFunction() {
        // Megnézzük a lefelé görgetett távolságot (scrollTop)
        let tavolsag = document.documentElement.scrollTop;

        // Ha a távolság nagyobb vagy egyenlő 100-zal, megjelenítjük a gombot
        if (tavolsag >= 100) {
            if (backToTopButton) {
                backToTopButton.style.display = "block";
            }
        } else {
            // Ha kevesebb, elrejtjük
            if (backToTopButton) {
                backToTopButton.style.display = "none";
            }
        }
    }
});