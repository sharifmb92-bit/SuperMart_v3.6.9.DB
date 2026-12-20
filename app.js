// Detección de app empaquetada vs web para enlaces de apoyo
    const esAppNativa = window.matchMedia('(display-mode: standalone)').matches || document.referrer.includes('android-app://') || window.navigator.standalone === true;
    if (esAppNativa) {
        document.querySelectorAll('.bloque-apoyo-web').forEach(el => { el.style.display = 'none'; });
    }

    // --- 7 IDIOMAS COMPLETOS ---
    const i18n = {
        es: {
            btn_cart: "Carro", search_ph: "🔍 Escribe producto (ej. perejil, tomate)...", app_heading: "Gasto Familiar",
            tab_food: "ALIMENTACIÓN", tab_home: "HOGAR Y VARIOS", all_supers: "Supermercado",
            cart_progress_lbl: "En cesta física:", btn_add_cart_short: "+ carro",
            dup_freq_warn: "⚠️ «{prod}» ya está guardado en esta lista de frecuentes.",
            btn_share_whatsapp_short: "Compartir WhatsApp",
            btn_import_hist_freq: "Importar a Frecuentes",
            hist_import_added: "📌 {count} nuevos importados a Frecuentes ({super})",
            hist_import_all_exist: "ℹ️ Todos los productos de este ticket ya están en Frecuentes.",
            rem_super_title: "Confirmar Supermercado", rem_super_select_lbl: "¿En qué supermercado quieres registrar esto?",
            rem_super_confirm_btn: "Confirmar y Registrar",
            rem_super_msg_single: "Vas a registrar <strong>{prod}</strong> ({precio}) en <strong>{super}</strong>. Revísalo antes de guardar para no apuntarlo en otro supermercado.",
            rem_super_msg_batch: "Vas a registrar <strong>{count} productos</strong> en <strong>{super}</strong>. Comprueba el supermercado elegido antes de guardar.",
            btn_paste_ticket_alt: "¿Ticket por Email o WhatsApp? Pegar texto aquí", paste_modal_title: "Pegar Lista o Ticket Digital",
            paste_modal_desc: "Pega aquí una lista de WhatsApp (ej. <i>leche, pan, tomates</i>) o el texto de un ticket digital recibido por email o WhatsApp. SuperMart detecta precios y categorías automáticamente:",
            paste_textarea_ph: "Ej.\nLeche entera, pan, tomates\no pega aquí tu ticket digital con precios...",
            btn_paste_clip: "📋 Pegar del portapapeles", btn_analyze_text: "🔍 Detectar productos",
            btn_import_to_cart: "🛒 Añadir al Carro Ahora", btn_import_to_freq: "📌 Guardar en Frecuentes (Ticket Digital)",
            paste_empty_warn: "Pega o escribe algún producto primero", cat_switch_lbl: "Categoría:",
            cat_fruit: "Fruta", cat_veg: "Verdura", cat_meat: "Carnicería", cat_fish: "Pescadería", cat_milk: "Leche", cat_dairy: "Lácteos", cat_coldcuts: "Embutidos", cat_bread: "Pan/Bollería", cat_pantry: "Legumbres/Pasta/Arroz", cat_eggs: "Huevos",
            cat_oils: "Aceites", cat_canned: "Conservas/Aceitunas", cat_coffee: "Café/Cacao", cat_drinks: "Bebidas", cat_snacks: "Dulces/Snacks", cat_frozen: "Congelados", cat_cleaning: "Limpieza", cat_hygiene: "Higiene", cat_paper: "Papel/Varios", cat_pets: "Mascotas",
            btn_pay: "PAGAR", pay_modal_title: "💳 Finalizar y Guardar Compra", pay_modal_sub: "¿En qué supermercado has comprado?", btn_confirm_save: "Guardar Ticket",
            btn_show_loyalty_pay: "Enseñar Tarjeta de Puntos / Descuentos en Caja", loyalty_modal_title: "💳 Tarjetas de Supermercado", loyalty_empty: "Aún no tienes tarjetas guardadas.",
            loyalty_tip_box: "💡 Enseña el código al lector de caja. Pulsa abajo para cambiar o subir foto de la tarjeta:",
            btn_upload_card: "📸 Foto / Captura de Tarjeta", btn_delete_card: "🗑️ Borrar Tarjeta", btn_back_cards: "← Ver Todas las Tarjetas", card_saved_ok: "💳 ¡Tarjeta guardada lista para caja!",
            dup_cart_title: "Ya está en el carro", dup_cart_msg: "Ya tienes <strong>{prod}</strong> ({qty} uds) en el carro. ¿Quieres añadir <strong>{add} uds</strong> más?", btn_add_anyway: "+ Añadir igual",
            move_cat_title: "Cambiar de Categoría", move_cat_sub: "Elige la categoría correcta:", btn_move_now: "Mover Aquí", moved_cat_toast: "📂 Movido a {cat}",
            geo_locating: "📍 Localizando supermercado por GPS...", geo_detected_ok: "📍 Detectado por GPS: {super} ({dist}m)",
            geo_doubt_multi: "⚠️ Hay {count} súpers cerca. Elige o escribe cuál es:", geo_unknown_place: "📍 Lugar nuevo: elige o escribe el supermercado", geo_saved_here: "📍 Ubicación GPS guardada para {super}",
            cafe_title: "☕ Apoyar el proyecto", cafe_desc: "<strong>SuperMart</strong> es una aplicación gratuita y sin anuncios.<br><br>Si te ayuda en tu día a día y deseas colaborar con su mantenimiento, puedes hacerlo mediante <strong>tarjeta, Google Pay o PayPal</strong>.",
            pay_revolut: "💳 Tarjeta o Google Pay (Revolut)", pay_paypal: "🅿️ PayPal", btn_buy_coffee_subtle: "Apoyar el proyecto",
            tut_title: "📖 Cómo usar SuperMart v3.6.9", tut_step1_b: "Apunta en segundos:", tut_step1: "Elige tu supermercado arriba (cada uno tiene su propio carro independiente) y añade desde el buscador o pegando tu lista 📋.",
            tut_step2_b: "En el súper:", tut_step2: "Toca el botón <b>🛒</b> arriba para ver el carro de ese súper por pasillos, marcar productos cogidos y ajustar precios o cantidades.",
            tut_step3_scan_b: "📷 Cámara y 💳 Tarjetas:", tut_step3_scan: "Toca 💳 en la barra superior para enseñar tu tarjeta en caja, y usa el botón flotante 📷 para detectar productos desde una foto.",
            tut_step3_b: "Control de gasto:", tut_step3: "El semáforo superior te avisará en verde, amarillo y rojo según te acerques a tu presupuesto.",
            tut_step4_b: "Al terminar:", tut_step4: "Pulsa <b>PAGAR</b>: detectará por GPS tu supermercado y guardará la compra en tu historial, donde podrás importarla a Frecuentes sin duplicados.",
            btn_understood: "¡Entendido!", calc_title: "🧮 Calculadora & Ofertas", calc_use: "📋 Usar", offer_title: "⚖️ Calculador de Oferta / Peso:", price_label: "Precio:", grams_label: "Gramos:", units_label: "Uds:",
            frequents_sub: "⚡ Productos Frecuentes (🏠 En casa | + carro | ✏️ Editar):", add_product_sub: "📝 Apuntar Producto (0.00€ si no sabes precio):",
            name_ph: "Producto...", price_ph: "Precio € (0.00)", btn_save_list: "Guardar en Lista",
            edit_prod_title: "✏️ Editar Producto", edit_prod_name: "Nombre del producto:", edit_prod_price: "Precio (€):", edit_prod_cat: "Categoría:", edit_prod_super: "Supermercado asignado:", btn_save: "Guardar",
            cart_title: "🛒 Productos en el Carro", btn_share_cart: "Compartir Lista por WhatsApp", hist_title: "📜 Historial de Compras",
            settings_title: "⚙️ Configuración", supers_manage_title: "🏪 Mis Supermercados, Tarjetas y GPS (Máx. 5):", super_name_ph: "Ej. Mercadona, Lidl...", btn_add_short: "Añadir",
            lang_select_label: "🌐 Idioma de la Aplicación:", budget_limit_label: "Límite de Presupuesto (€):",
            btn_save_limit: "Guardar Límite", btn_view_hist: "📜 Ver Historial de Compras Guardadas", danger_zone: "⚠️ ZONA DE PELIGRO", btn_clear_hist: "Borrar Historial Completo",
            switch_aisles_label: "🛒 Ordenar por Pasillos / Zonas:", sync_title: "📱 Sincronización y Clave Compartida:",
            sync_share_warning: "ℹ️ Misma clave = lista compartida entre ambos móviles. Si editáis a la vez o sin conexión, el último guardado puede pisar un cambio simultáneo.",
            btn_copy_key: "Copiar Clave", btn_link_device: "Vincular Móvil", btn_unlink_device: "Desvincular Dispositivo",
            link_modal_desc: "Pega la clave (usr_...) del dispositivo principal. Los datos de este móvil se enlazarán a la lista compartida.", btn_link_now: "Vincular Ahora",
            zone_entrance: "Zona 1: Entrada y Frescos", zone_dry: "Zona 2: Pasillos Secos (Despensa)", zone_cold: "Zona 3: Murales de Frío & Carnes", zone_home: "Zona 4: Droguería y Cuidado Personal", zone_checkout: "Zona 5: Salida & Congelados",
            scanner_super_label: "🏪 Asignar productos a supermercado:", btn_open_camera: "Abrir Cámara", btn_open_gallery: "Subir Foto", btn_snap_photo: "Hacer Foto",
            photo_tip: "Enfoca bien los nombres y precios del ticket", ocr_local_tip: "Procesando localmente en tu móvil",
            acc_items_title: "Productos Acumulados:", btn_add_more_photos: "Fotografiar otro tramo del ticket", btn_cancel: "Cancelar", btn_import_app: "¡Importar A la App!",
            in_cart_badge: "en carro:", general_super: "Respaldo / General", no_frequents: "No hay productos frecuentes aún.",
            no_prod_super_msg: "No hay productos guardados para este supermercado en esta categoría.",
            search_view_btn: "Ver", search_open_btn: "Abrir", search_not_found: "No está en frecuentes. Pulsa + carro para añadirlo directo.",
            ocr_analyzing: "Analizando...", ocr_no_prices: "No se reconocieron precios claros en esta foto.", ocr_read_error: "Error al leer imagen, intenta enfocar mejor",
            last_purchase_lbl: "Última compra", tap_view_list: "Toca para ver la lista", no_recent_purchases: "Sin compras recientes guardadas.",
            month_spent_lbl: "Gasto acumulado este mes", cart_empty_msg: "El carro está vacío.", no_saved_history: "No hay compras guardadas en el historial.",
            btn_reorder: "Volver a comprar", saved_history_toast: "¡Compra guardada en historial!",
            prod_apples: "Manzanas", prod_bananas: "Plátanos", prod_tomatoes: "Tomates", prod_lettuce: "Lechuga",
            prod_chicken_breast: "Pechuga Pollo", prod_minced_meat: "Carne Picada", prod_detergent: "Detergente",
            prod_floor_cleaner: "Fregasuelos", prod_pack_milk: "Pack Leche 6L", prod_liter_milk: "Litro Leche",
            prod_lentils_can: "Lentejas Bote", prod_chickpeas: "Garbanzos", prod_olives_can: "Aceitunas Bote", prod_tuna_can: "Lata Atún"
        },
        en: {
            btn_cart: "Cart", search_ph: "🔍 Search product (e.g. parsley, tomato)...", app_heading: "Family Budget",
            tab_food: "GROCERIES", tab_home: "HOME & MORE", all_supers: "Supermarket",
            cart_progress_lbl: "In basket:", btn_add_cart_short: "+ cart",
            dup_freq_warn: "⚠️ \"{prod}\" is already saved in this favorites list.",
            btn_share_whatsapp_short: "Share WhatsApp",
            btn_import_hist_freq: "Import to Favorites",
            hist_import_added: "📌 {count} new items imported to Favorites ({super})",
            hist_import_all_exist: "ℹ️ All items from this receipt are already in Favorites.",
            rem_super_title: "Confirm Supermarket", rem_super_select_lbl: "Which supermarket should this be saved to?",
            rem_super_confirm_btn: "Confirm & Save",
            rem_super_msg_single: "You are about to save <strong>{prod}</strong> ({precio}) in <strong>{super}</strong>. Double-check before saving.",
            rem_super_msg_batch: "You are about to save <strong>{count} items</strong> in <strong>{super}</strong>. Please check the selected store.",
            btn_paste_ticket_alt: "Digital receipt by Email/WhatsApp? Paste here", paste_modal_title: "Paste List or Digital Receipt",
            paste_modal_desc: "Paste a WhatsApp list (e.g. <i>milk, bread, tomatoes</i>) or a digital receipt. SuperMart detects prices and categories automatically:",
            paste_textarea_ph: "E.g.\nMilk, bread, tomatoes\nor paste your digital receipt with prices...",
            btn_paste_clip: "📋 Paste from clipboard", btn_analyze_text: "🔍 Detect items",
            btn_import_to_cart: "🛒 Add to Cart Now", btn_import_to_freq: "📌 Save to Favorites (Digital Receipt)",
            paste_empty_warn: "Paste or type at least one item first", cat_switch_lbl: "Category:",
            cat_fruit: "Fruit", cat_veg: "Vegetables", cat_meat: "Meat", cat_fish: "Fish", cat_milk: "Milk", cat_dairy: "Dairy", cat_coldcuts: "Cold Cuts", cat_bread: "Bakery", cat_pantry: "Pantry/Pasta/Rice", cat_eggs: "Eggs",
            cat_oils: "Oils", cat_canned: "Canned/Olives", cat_coffee: "Coffee/Cocoa", cat_drinks: "Drinks", cat_snacks: "Snacks/Sweets", cat_frozen: "Frozen", cat_cleaning: "Cleaning", cat_hygiene: "Hygiene", cat_paper: "Paper/Misc", cat_pets: "Pets",
            btn_pay: "PAY", pay_modal_title: "💳 Finish & Save Purchase", pay_modal_sub: "Which supermarket did you shop at?", btn_confirm_save: "Save Receipt",
            btn_show_loyalty_pay: "Show Loyalty / Points Card at Checkout", loyalty_modal_title: "💳 Store Loyalty Cards", loyalty_empty: "No loyalty cards saved yet.",
            loyalty_tip_box: "💡 Show the barcode to the scanner. Tap below to upload or change the photo:",
            btn_upload_card: "📸 Photo / Screenshot of Card", btn_delete_card: "🗑️ Delete Card", btn_back_cards: "← View All Cards", card_saved_ok: "💳 Card saved and ready for checkout!",
            dup_cart_title: "Already in cart", dup_cart_msg: "You already have <strong>{prod}</strong> ({qty} pcs) in your cart. Add <strong>{add} pcs</strong> more?", btn_add_anyway: "+ Add anyway",
            move_cat_title: "Change Category", move_cat_sub: "Choose the correct category:", btn_move_now: "Move Here", moved_cat_toast: "📂 Moved to {cat}",
            geo_locating: "📍 Locating supermarket via GPS...", geo_detected_ok: "📍 Detected by GPS: {super} ({dist}m)",
            geo_doubt_multi: "⚠️ {count} stores nearby. Please select one:", geo_unknown_place: "📍 New location: choose or type the store", geo_saved_here: "📍 GPS location saved for {super}",
            cafe_title: "☕ Support the project", cafe_desc: "<strong>SuperMart</strong> is free and ad-free.<br><br>If it helps you daily and you want to support its development, you can do so via <strong>card, Google Pay or PayPal</strong>.",
            pay_revolut: "💳 Card or Google Pay (Revolut)", pay_paypal: "🅿️ PayPal", btn_buy_coffee_subtle: "Support the project",
            tut_title: "📖 How to use SuperMart v3.6.9", tut_step1_b: "Add in seconds:", tut_step1: "Pick your store at the top (each has its own independent cart) and add from search or paste your list 📋.",
            tut_step2_b: "At the store:", tut_step2: "Tap <b>🛒</b> at the top to view items by aisle, check them off, and edit prices or quantities.",
            tut_step3_scan_b: "📷 Camera & 💳 Cards:", tut_step3_scan: "Tap 💳 in the top bar for your loyalty card, and use the floating 📷 button to detect products from a photo.",
            tut_step3_b: "Budget control:", tut_step3: "The top progress bar shifts green, yellow, and red as you near your limit.",
            tut_step4_b: "When done:", tut_step4: "Tap <b>PAY</b> to detect your store via GPS and save to history, where you can import items to Favorites.",
            btn_understood: "Got it!", calc_title: "🧮 Calculator & Deals", calc_use: "📋 Use", offer_title: "⚖️ Price per Kg Calculator:", price_label: "Price:", grams_label: "Grams:", units_label: "Qty:",
            frequents_sub: "⚡ Favorite Items (🏠 At home | + cart | ✏️ Edit):", add_product_sub: "📝 Add Item (0.00€ if price unknown):",
            name_ph: "Product...", price_ph: "Price € (0.00)", btn_save_list: "Save to List",
            edit_prod_title: "✏️ Edit Item", edit_prod_name: "Product name:", edit_prod_price: "Price (€):", edit_prod_cat: "Category:", edit_prod_super: "Assigned store:", btn_save: "Save",
            cart_title: "🛒 Items in Cart", btn_share_cart: "Share List via WhatsApp", hist_title: "📜 Purchase History",
            settings_title: "⚙️ Settings", supers_manage_title: "🏪 My Stores, Cards & GPS (Max 5):", super_name_ph: "E.g. Aldi, Lidl...", btn_add_short: "Add",
            lang_select_label: "🌐 App Language:", budget_limit_label: "Budget Limit (€):",
            btn_save_limit: "Save Limit", btn_view_hist: "📜 View Saved Purchases", danger_zone: "⚠️ DANGER ZONE", btn_clear_hist: "Clear Full History",
            switch_aisles_label: "🛒 Sort by Aisles / Zones:", sync_title: "📱 Sync & Shared Key:",
            sync_share_warning: "ℹ️ Same key = shared list between both phones. Simultaneous or offline edits may overwrite each other.",
            btn_copy_key: "Copy Key", btn_link_device: "Link Phone", btn_unlink_device: "Unlink Device",
            link_modal_desc: "Paste the key (usr_...) from your main device to link this phone to the shared list.", btn_link_now: "Link Now",
            zone_entrance: "Zone 1: Entrance & Fresh", zone_dry: "Zone 2: Dry Aisles (Pantry)", zone_cold: "Zone 3: Cold & Meat", zone_home: "Zone 4: Cleaning & Hygiene", zone_checkout: "Zone 5: Checkout & Frozen",
            scanner_super_label: "🏪 Assign items to store:", btn_open_camera: "Open Camera", btn_open_gallery: "Upload Photo", btn_snap_photo: "Take Photo",
            photo_tip: "Focus clearly on names and prices", ocr_local_tip: "Processed locally on your device",
            acc_items_title: "Detected Items:", btn_add_more_photos: "Photograph another section", btn_cancel: "Cancel", btn_import_app: "Import to App!",
            in_cart_badge: "in cart:", general_super: "Backup / General", no_frequents: "No favorite items yet.",
            no_prod_super_msg: "No items saved for this store in this category.",
            search_view_btn: "View", search_open_btn: "Open", search_not_found: "Not in favorites. Tap + cart to add directly.",
            ocr_analyzing: "Analyzing...", ocr_no_prices: "No clear prices found in this photo.", ocr_read_error: "Error reading image, try better focus",
            last_purchase_lbl: "Last purchase", tap_view_list: "Tap to view list", no_recent_purchases: "No recent purchases saved.",
            month_spent_lbl: "Total spent this month", cart_empty_msg: "Cart is empty.", no_saved_history: "No purchases in history.",
            btn_reorder: "Buy again", saved_history_toast: "Purchase saved to history!",
            prod_apples: "Apples", prod_bananas: "Bananas", prod_tomatoes: "Tomatoes", prod_lettuce: "Lettuce",
            prod_chicken_breast: "Chicken Breast", prod_minced_meat: "Minced Meat", prod_detergent: "Laundry Detergent",
            prod_floor_cleaner: "Floor Cleaner", prod_pack_milk: "Milk Pack 6L", prod_liter_milk: "Liter Milk",
            prod_lentils_can: "Canned Lentils", prod_chickpeas: "Chickpeas", prod_olives_can: "Canned Olives", prod_tuna_can: "Canned Tuna"
        },
        fr: {
            btn_cart: "Panier", search_ph: "🔍 Rechercher un produit...", app_heading: "Budget Familial",
            tab_food: "ALIMENTATION", tab_home: "MAISON & DIVERS", all_supers: "Supermarché",
            cart_progress_lbl: "Dans le panier:", btn_add_cart_short: "+ panier",
            dup_freq_warn: "⚠️ «{prod}» est déjà dans vos favoris.",
            btn_share_whatsapp_short: "Partager WhatsApp",
            btn_import_hist_freq: "Importer aux Favoris",
            hist_import_added: "📌 {count} nouveaux importés aux Favoris ({super})",
            hist_import_all_exist: "ℹ️ Tous les produits sont déjà dans les Favoris.",
            rem_super_title: "Confirmer le Supermarché", rem_super_select_lbl: "Dans quel magasin enregistrer ?",
            rem_super_confirm_btn: "Confirmer et Enregistrer",
            rem_super_msg_single: "Enregistrer <strong>{prod}</strong> ({precio}) chez <strong>{super}</strong>.",
            rem_super_msg_batch: "Enregistrer <strong>{count} produits</strong> chez <strong>{super}</strong>.",
            btn_paste_ticket_alt: "Ticket reçu par Email/WhatsApp ? Coller ici", paste_modal_title: "Coller Liste ou Ticket Digital",
            paste_modal_desc: "Collez une liste WhatsApp ou un ticket digital. SuperMart détecte prix et catégories automatiquement :",
            paste_textarea_ph: "Ex.\nLait, pain, tomates\nou collez votre ticket...",
            btn_paste_clip: "📋 Coller", btn_analyze_text: "🔍 Détecter",
            btn_import_to_cart: "🛒 Ajouter au Panier", btn_import_to_freq: "📌 Sauver aux Favoris",
            paste_empty_warn: "Collez d'abord un produit", cat_switch_lbl: "Catégorie:",
            cat_fruit: "Fruits", cat_veg: "Légumes", cat_meat: "Viande", cat_fish: "Poisson", cat_milk: "Lait", cat_dairy: "Laitages", cat_coldcuts: "Charcuterie", cat_bread: "Boulangerie", cat_pantry: "Épicerie/Pâtes/Riz", cat_eggs: "Œufs",
            cat_oils: "Huiles", cat_canned: "Conserves", cat_coffee: "Café/Cacao", cat_drinks: "Boissons", cat_snacks: "Snacks/Sucré", cat_frozen: "Surgelés", cat_cleaning: "Entretien", cat_hygiene: "Hygiène", cat_paper: "Papier/Divers", cat_pets: "Animaux",
            btn_pay: "PAYER", pay_modal_title: "💳 Terminer et Sauvegarder", pay_modal_sub: "Dans quel magasin avez-vous acheté ?", btn_confirm_save: "Enregistrer le Ticket",
            btn_show_loyalty_pay: "Afficher Carte de Fidélité", loyalty_modal_title: "💳 Cartes de Fidélité", loyalty_empty: "Aucune carte enregistrée.",
            loyalty_tip_box: "💡 Présentez le code à la caisse. Appuyez ci-dessous pour ajouter une photo :",
            btn_upload_card: "📸 Photo / Capture", btn_delete_card: "🗑️ Supprimer", btn_back_cards: "← Toutes les Cartes", card_saved_ok: "💳 Carte enregistrée !",
            dup_cart_title: "Déjà dans le panier", dup_cart_msg: "Vous avez déjà <strong>{prod}</strong> ({qty}). Ajouter <strong>{add}</strong> de plus ?", btn_add_anyway: "+ Ajouter",
            move_cat_title: "Changer de Catégorie", move_cat_sub: "Choisissez la catégorie :", btn_move_now: "Déplacer", moved_cat_toast: "📂 Déplacé vers {cat}",
            geo_locating: "📍 Localisation GPS...", geo_detected_ok: "📍 GPS : {super} ({dist}m)",
            geo_doubt_multi: "⚠️ {count} magasins proches. Choisissez :", geo_unknown_place: "📍 Nouveau lieu : choisissez le magasin", geo_saved_here: "📍 GPS enregistré pour {super}",
            cafe_title: "☕ Soutenir le projet", cafe_desc: "<strong>SuperMart</strong> est gratuit et sans publicité.",
            pay_revolut: "💳 Carte / Google Pay (Revolut)", pay_paypal: "🅿️ PayPal", btn_buy_coffee_subtle: "Soutenir le projet",
            tut_title: "📖 Guide SuperMart v3.6.9", tut_step1_b: "Ajoutez vite:", tut_step1: "Choisissez votre magasin en haut et ajoutez vos produits.",
            tut_step2_b: "En magasin:", tut_step2: "Touchez <b>🛒</b> pour voir par rayons et cocher vos articles.",
            tut_step3_scan_b: "📷 Caméra & 💳 Cartes:", tut_step3_scan: "Utilisez 💳 pour votre carte et 📷 pour scanner un ticket.",
            tut_step3_b: "Budget:", tut_step3: "La barre change de couleur selon votre limite.",
            tut_step4_b: "À la fin:", tut_step4: "Appuyez sur <b>PAYER</b> pour sauvegarder dans l'historique.",
            btn_understood: "Compris !", calc_title: "🧮 Calculatrice", calc_use: "📋 Utiliser", offer_title: "⚖️ Prix au Kg :", price_label: "Prix:", grams_label: "Grammes:", units_label: "Qté:",
            frequents_sub: "⚡ Favoris (🏠 En stock | + panier | ✏️ Modifier):", add_product_sub: "📝 Ajouter un produit:",
            name_ph: "Produit...", price_ph: "Prix € (0.00)", btn_save_list: "Enregistrer",
            edit_prod_title: "✏️ Modifier", edit_prod_name: "Nom:", edit_prod_price: "Prix (€):", edit_prod_cat: "Catégorie:", edit_prod_super: "Magasin:", btn_save: "Sauver",
            cart_title: "🛒 Panier", btn_share_cart: "Partager via WhatsApp", hist_title: "📜 Historique",
            settings_title: "⚙️ Paramètres", supers_manage_title: "🏪 Mes Magasins (Max 5):", super_name_ph: "Ex. Carrefour, Lidl...", btn_add_short: "Ajouter",
            lang_select_label: "🌐 Langue:", budget_limit_label: "Limite Budget (€):",
            btn_save_limit: "Enregistrer", btn_view_hist: "📜 Voir l'Historique", danger_zone: "⚠️ ZONE DANGER", btn_clear_hist: "Effacer l'Historique",
            switch_aisles_label: "🛒 Trier par Rayons:", sync_title: "📱 Synchronisation:",
            sync_share_warning: "ℹ️ Même clé = liste partagée entre deux téléphones.",
            btn_copy_key: "Copier Clé", btn_link_device: "Lier Mobile", btn_unlink_device: "Dissocier",
            link_modal_desc: "Collez la clé (usr_...) de l'appareil principal.", btn_link_now: "Lier",
            zone_entrance: "Zone 1: Entrée & Frais", zone_dry: "Zone 2: Épicerie", zone_cold: "Zone 3: Frais & Viandes", zone_home: "Zone 4: Maison & Hygiène", zone_checkout: "Zone 5: Surgelés",
            scanner_super_label: "🏪 Assigner au magasin:", btn_open_camera: "Caméra", btn_open_gallery: "Photo", btn_snap_photo: "Capturer",
            photo_tip: "Cadrez bien les prix", ocr_local_tip: "Traitement local",
            acc_items_title: "Produits détectés:", btn_add_more_photos: "Ajouter une photo", btn_cancel: "Annuler", btn_import_app: "Importer !",
            in_cart_badge: "panier:", general_super: "Général", no_frequents: "Aucun favori.",
            no_prod_super_msg: "Aucun produit pour ce magasin.",
            search_view_btn: "Voir", search_open_btn: "Ouvrir", search_not_found: "Non trouvé. Appuyez sur + panier.",
            ocr_analyzing: "Analyse...", ocr_no_prices: "Aucun prix détecté.", ocr_read_error: "Erreur de lecture",
            last_purchase_lbl: "Dernier achat", tap_view_list: "Voir la liste", no_recent_purchases: "Aucun achat récent.",
            month_spent_lbl: "Dépenses du mois", cart_empty_msg: "Le panier est vide.", no_saved_history: "Historique vide.",
            btn_reorder: "Racheter", saved_history_toast: "Achat enregistré !",
            prod_apples: "Pommes", prod_bananas: "Bananes", prod_tomatoes: "Tomates", prod_lettuce: "Laitue",
            prod_chicken_breast: "Blanc de Poulet", prod_minced_meat: "Viande Hachée", prod_detergent: "Lessive",
            prod_floor_cleaner: "Nettoyant Sol", prod_pack_milk: "Pack de Lait 6L", prod_liter_milk: "Litre de Lait",
            prod_lentils_can: "Lentilles en Boîte", prod_chickpeas: "Pois Chiches", prod_olives_can: "Olives en Boîte", prod_tuna_can: "Thon en Boîte"
        },
        it: {
            btn_cart: "Carrello", search_ph: "🔍 Cerca prodotto...", app_heading: "Spesa Familiare",
            tab_food: "ALIMENTARI", tab_home: "CASA E VARI", all_supers: "Supermercato",
            cart_progress_lbl: "Nel carrello:", btn_add_cart_short: "+ carrello",
            dup_freq_warn: "⚠️ «{prod}» è già nei preferiti.",
            btn_share_whatsapp_short: "Condividi WhatsApp",
            btn_import_hist_freq: "Importa nei Preferiti",
            hist_import_added: "📌 {count} importati nei Preferiti ({super})",
            hist_import_all_exist: "ℹ️ Tutti i prodotti sono già nei Preferiti.",
            rem_super_title: "Conferma Supermercato", rem_super_select_lbl: "In quale supermercato salvare?",
            rem_super_confirm_btn: "Conferma",
            rem_super_msg_single: "Salvare <strong>{prod}</strong> ({precio}) in <strong>{super}</strong>.",
            rem_super_msg_batch: "Salvare <strong>{count} prodotti</strong> in <strong>{super}</strong>.",
            btn_paste_ticket_alt: "Scontrino digitale? Incolla qui", paste_modal_title: "Incolla Lista o Scontrino",
            paste_modal_desc: "Incolla una lista WhatsApp o scontrino digitale.",
            paste_textarea_ph: "Es.\nLatte, pane, pomodori...",
            btn_paste_clip: "📋 Incolla", btn_analyze_text: "🔍 Rileva",
            btn_import_to_cart: "🛒 Aggiungi al Carrello", btn_import_to_freq: "📌 Salva nei Preferiti",
            paste_empty_warn: "Incolla prima un prodotto", cat_switch_lbl: "Categoria:",
            cat_fruit: "Frutta", cat_veg: "Verdura", cat_meat: "Carne", cat_fish: "Pesce", cat_milk: "Latte", cat_dairy: "Latticini", cat_coldcuts: "Salumi", cat_bread: "Pane", cat_pantry: "Pasta/Riso", cat_eggs: "Uova",
            cat_oils: "Oli", cat_canned: "Conserve", cat_coffee: "Caffè", cat_drinks: "Bevande", cat_snacks: "Dolci/Snack", cat_frozen: "Surgelati", cat_cleaning: "Pulizia", cat_hygiene: "Igiene", cat_paper: "Carta/Vari", cat_pets: "Animali",
            btn_pay: "PAGA", pay_modal_title: "💳 Salva Spesa", pay_modal_sub: "Dove hai acquistato?", btn_confirm_save: "Salva Scontrino",
            btn_show_loyalty_pay: "Mostra Carta Fedeltà", loyalty_modal_title: "💳 Carte Fedeltà", loyalty_empty: "Nessuna carta salvata.",
            loyalty_tip_box: "💡 Mostra il codice alla cassa:",
            btn_upload_card: "📸 Foto Carta", btn_delete_card: "🗑️ Elimina", btn_back_cards: "← Tutte le Carte", card_saved_ok: "💳 Carta salvata!",
            dup_cart_title: "Già nel carrello", dup_cart_msg: "Hai già <strong>{prod}</strong> ({qty}). Aggiungere <strong>{add}</strong>?", btn_add_anyway: "+ Aggiungi",
            move_cat_title: "Cambia Categoria", move_cat_sub: "Scegli:", btn_move_now: "Sposta", moved_cat_toast: "📂 Spostato in {cat}",
            geo_locating: "📍 GPS...", geo_detected_ok: "📍 GPS: {super} ({dist}m)",
            geo_doubt_multi: "⚠️ {count} negozi vicini:", geo_unknown_place: "📍 Nuovo luogo:", geo_saved_here: "📍 GPS salvato per {super}",
            cafe_title: "☕ Supporta il progetto", cafe_desc: "<strong>SuperMart</strong> è gratuita e senza pubblicità.",
            pay_revolut: "💳 Carta / Google Pay", pay_paypal: "🅿️ PayPal", btn_buy_coffee_subtle: "Supporta il progetto",
            tut_title: "📖 Guida SuperMart v3.6.9", tut_step1_b: "Aggiungi subito:", tut_step1: "Scegli il supermercato in alto.",
            tut_step2_b: "Al negozio:", tut_step2: "Tocca <b>🛒</b> per spuntare i prodotti.",
            tut_step3_scan_b: "📷 Fotocamera e 💳 Carte:", tut_step3_scan: "Usa 💳 per le carte e 📷 per la fotocamera.",
            tut_step3_b: "Budget:", tut_step3: "La barra superiore cambia colore.",
            tut_step4_b: "Alla fine:", tut_step4: "Premi <b>PAGA</b> per salvare.",
            btn_understood: "Capito!", calc_title: "🧮 Calcolatrice", calc_use: "📋 Usa", offer_title: "⚖️ Prezzo al Kg:", price_label: "Prezzo:", grams_label: "Grammi:", units_label: "Qtà:",
            frequents_sub: "⚡ Preferiti (🏠 In casa | + carrello | ✏️):", add_product_sub: "📝 Nuovo prodotto:",
            name_ph: "Prodotto...", price_ph: "Prezzo €", btn_save_list: "Salva",
            edit_prod_title: "✏️ Modifica", edit_prod_name: "Nome:", edit_prod_price: "Prezzo (€):", edit_prod_cat: "Categoria:", edit_prod_super: "Negozio:", btn_save: "Salva",
            cart_title: "🛒 Carrello", btn_share_cart: "Condividi WhatsApp", hist_title: "📜 Cronologia",
            settings_title: "⚙️ Impostazioni", supers_manage_title: "🏪 Supermercati (Max 5):", super_name_ph: "Es. Lidl, Coop...", btn_add_short: "Aggiungi",
            lang_select_label: "🌐 Lingua:", budget_limit_label: "Limite (€):",
            btn_save_limit: "Salva", btn_view_hist: "📜 Cronologia", danger_zone: "⚠️ PERICOLO", btn_clear_hist: "Svuota Cronologia",
            switch_aisles_label: "🛒 Per Corsie:", sync_title: "📱 Sincronizzazione:",
            sync_share_warning: "ℹ️ Stessa chiave = lista condivisa.",
            btn_copy_key: "Copia", btn_link_device: "Collega", btn_unlink_device: "Scollega",
            link_modal_desc: "Incolla la chiave (usr_...).", btn_link_now: "Collega",
            zone_entrance: "Zona 1: Freschi", zone_dry: "Zona 2: Dispensa", zone_cold: "Zona 3: Frigo e Carne", zone_home: "Zona 4: Casa", zone_checkout: "Zona 5: Surgelati",
            scanner_super_label: "🏪 Negozio:", btn_open_camera: "Fotocamera", btn_open_gallery: "Foto", btn_snap_photo: "Scatta",
            photo_tip: "Inquadra bene i prezzi", ocr_local_tip: "Locale",
            acc_items_title: "Prodotti:", btn_add_more_photos: "Altra foto", btn_cancel: "Annulla", btn_import_app: "Importa!",
            in_cart_badge: "nel carrello:", general_super: "Generale", no_frequents: "Nessun preferito.",
            no_prod_super_msg: "Nessun prodotto per questo negozio.",
            search_view_btn: "Vedi", search_open_btn: "Apri", search_not_found: "Non trovato. Tocca + carrello.",
            ocr_analyzing: "Analisi...", ocr_no_prices: "Nessun prezzo rilevato.", ocr_read_error: "Errore lettura",
            last_purchase_lbl: "Ultima spesa", tap_view_list: "Vedi lista", no_recent_purchases: "Nessuna spesa recente.",
            month_spent_lbl: "Spesa del mese", cart_empty_msg: "Carrello vuoto.", no_saved_history: "Nessuna spesa salvata.",
            btn_reorder: "Ricompra", saved_history_toast: "Salvato!",
            prod_apples: "Mele", prod_bananas: "Banane", prod_tomatoes: "Pomodori", prod_lettuce: "Lattuga",
            prod_chicken_breast: "Petto di Pollo", prod_minced_meat: "Carne Macinata", prod_detergent: "Detersivo",
            prod_floor_cleaner: "Lavapavimenti", prod_pack_milk: "Confezione Latte 6L", prod_liter_milk: "Litro di Latte",
            prod_lentils_can: "Lenticchie in Scatola", prod_chickpeas: "Ceci", prod_olives_can: "Olive in Vaso", prod_tuna_can: "Tonno in Scatola"
        },
        de: {
            btn_cart: "Wagen", search_ph: "🔍 Produkt suchen...", app_heading: "Haushaltsbudget",
            tab_food: "LEBENSMITTEL", tab_home: "HAUSHALT", all_supers: "Supermarkt",
            cart_progress_lbl: "Im Korb:", btn_add_cart_short: "+ Korb",
            dup_freq_warn: "⚠️ „{prod}“ ist schon in den Favoriten.",
            btn_share_whatsapp_short: "WhatsApp teilen",
            btn_import_hist_freq: "In Favoriten",
            hist_import_added: "📌 {count} importiert ({super})",
            hist_import_all_exist: "ℹ️ Alle Artikel sind bereits gespeichert.",
            rem_super_title: "Supermarkt bestätigen", rem_super_select_lbl: "Welcher Supermarkt?",
            rem_super_confirm_btn: "Bestätigen",
            rem_super_msg_single: "<strong>{prod}</strong> ({precio}) in <strong>{super}</strong> speichern.",
            rem_super_msg_batch: "<strong>{count} Artikel</strong> in <strong>{super}</strong> speichern.",
            btn_paste_ticket_alt: "Digitalen Bon hier einfügen", paste_modal_title: "Liste oder Bon einfügen",
            paste_modal_desc: "WhatsApp-Liste oder Bon einfügen.",
            paste_textarea_ph: "z.B.\nMilch, Brot, Tomaten...",
            btn_paste_clip: "📋 Einfügen", btn_analyze_text: "🔍 Erkennen",
            btn_import_to_cart: "🛒 In den Wagen", btn_import_to_freq: "📌 Zu Favoriten",
            paste_empty_warn: "Bitte zuerst etwas eingeben", cat_switch_lbl: "Kategorie:",
            cat_fruit: "Obst", cat_veg: "Gemüse", cat_meat: "Fleisch", cat_fish: "Fisch", cat_milk: "Milch", cat_dairy: "Milchprodukte", cat_coldcuts: "Wurst", cat_bread: "Bäckerei", cat_pantry: "Vorrat/Nudeln/Reis", cat_eggs: "Eier",
            cat_oils: "Öle", cat_canned: "Konserven", cat_coffee: "Kaffee/Kakao", cat_drinks: "Getränke", cat_snacks: "Snacks", cat_frozen: "Tiefkühl", cat_cleaning: "Reinigung", cat_hygiene: "Hygiene", cat_paper: "Papier", cat_pets: "Tierbedarf",
            btn_pay: "ZAHLEN", pay_modal_title: "💳 Einkauf speichern", pay_modal_sub: "Wo hast du eingekauft?", btn_confirm_save: "Speichern",
            btn_show_loyalty_pay: "Kundenkarte zeigen", loyalty_modal_title: "💳 Kundenkarten", loyalty_empty: "Keine Karten gespeichert.",
            loyalty_tip_box: "💡 Barcode an der Kasse zeigen:",
            btn_upload_card: "📸 Foto hochladen", btn_delete_card: "🗑️ Löschen", btn_back_cards: "← Alle Karten", card_saved_ok: "💳 Gespeichert!",
            dup_cart_title: "Schon im Wagen", dup_cart_msg: "<strong>{prod}</strong> ({qty}x) ist schon drin. <strong>{add}x</strong> dazu?", btn_add_anyway: "+ Hinzufügen",
            move_cat_title: "Kategorie ändern", move_cat_sub: "Wählen:", btn_move_now: "Verschieben", moved_cat_toast: "📂 Verschoben nach {cat}",
            geo_locating: "📍 GPS...", geo_detected_ok: "📍 GPS: {super} ({dist}m)",
            geo_doubt_multi: "⚠️ {count} Märkte in der Nähe:", geo_unknown_place: "📍 Neuer Ort:", geo_saved_here: "📍 GPS gespeichert für {super}",
            cafe_title: "☕ Projekt unterstützen", cafe_desc: "<strong>SuperMart</strong> ist kostenlos und werbefrei.",
            pay_revolut: "💳 Karte / Google Pay", pay_paypal: "🅿️ PayPal", btn_buy_coffee_subtle: "Unterstützen",
            tut_title: "📖 Hilfe SuperMart v3.6.9", tut_step1_b: "Schnell erfassen:", tut_step1: "Supermarkt oben wählen.",
            tut_step2_b: "Im Markt:", tut_step2: "<b>🛒</b> tippen und abhaken.",
            tut_step3_scan_b: "📷 Kamera & 💳 Karten:", tut_step3_scan: "💳 für Karten, 📷 für Fotos.",
            tut_step3_b: "Budget:", tut_step3: "Balken zeigt das Limit.",
            tut_step4_b: "Am Ende:", tut_step4: "<b>ZAHLEN</b> drücken.",
            btn_understood: "Verstanden!", calc_title: "🧮 Rechner", calc_use: "📋 Nutzen", offer_title: "⚖️ Preis / Kg:", price_label: "Preis:", grams_label: "Gramm:", units_label: "Stk:",
            frequents_sub: "⚡ Favoriten (🏠 Zuhause | + Korb | ✏️):", add_product_sub: "📝 Neu:",
            name_ph: "Produkt...", price_ph: "Preis €", btn_save_list: "Speichern",
            edit_prod_title: "✏️ Bearbeiten", edit_prod_name: "Name:", edit_prod_price: "Preis (€):", edit_prod_cat: "Kategorie:", edit_prod_super: "Markt:", btn_save: "Speichern",
            cart_title: "🛒 Wagen", btn_share_cart: "WhatsApp teilen", hist_title: "📜 Verlauf",
            settings_title: "⚙️ Einstellungen", supers_manage_title: "🏪 Märkte (Max 5):", super_name_ph: "z.B. Lidl, Aldi...", btn_add_short: "Hinzufügen",
            lang_select_label: "🌐 Sprache:", budget_limit_label: "Limit (€):",
            btn_save_limit: "Speichern", btn_view_hist: "📜 Verlauf", danger_zone: "⚠️ GEFAHR", btn_clear_hist: "Verlauf löschen",
            switch_aisles_label: "🛒 Nach Gängen:", sync_title: "📱 Sync:",
            sync_share_warning: "ℹ️ Gleicher Schlüssel = geteilte Liste.",
            btn_copy_key: "Kopieren", btn_link_device: "Verknüpfen", btn_unlink_device: "Trennen",
            link_modal_desc: "Schlüssel (usr_...) einfügen.", btn_link_now: "Verknüpfen",
            zone_entrance: "Zone 1: Frische", zone_dry: "Zone 2: Vorrat", zone_cold: "Zone 3: Kühlung", zone_home: "Zone 4: Haushalt", zone_checkout: "Zone 5: Tiefkühl",
            scanner_super_label: "🏪 Markt:", btn_open_camera: "Kamera", btn_open_gallery: "Foto", btn_snap_photo: "Aufnehmen",
            photo_tip: "Preise klar fokussieren", ocr_local_tip: "Lokal",
            acc_items_title: "Erkannt:", btn_add_more_photos: "Weiteres Foto", btn_cancel: "Abbrechen", btn_import_app: "Importieren!",
            in_cart_badge: "im Korb:", general_super: "Allgemein", no_frequents: "Keine Favoriten.",
            no_prod_super_msg: "Keine Artikel für diesen Markt.",
            search_view_btn: "Ansehen", search_open_btn: "Öffnen", search_not_found: "Nicht gefunden.",
            ocr_analyzing: "Analysiere...", ocr_no_prices: "Keine Preise erkannt.", ocr_read_error: "Lesefehler",
            last_purchase_lbl: "Letzter Einkauf", tap_view_list: "Liste anzeigen", no_recent_purchases: "Keine Einkäufe.",
            month_spent_lbl: "Ausgaben diesen Monat", cart_empty_msg: "Wagen ist leer.", no_saved_history: "Kein Verlauf.",
            btn_reorder: "Nochmal kaufen", saved_history_toast: "Gespeichert!",
            prod_apples: "Äpfel", prod_bananas: "Bananen", prod_tomatoes: "Tomaten", prod_lettuce: "Salat",
            prod_chicken_breast: "Hähnchenbrust", prod_minced_meat: "Hackfleisch", prod_detergent: "Waschmittel",
            prod_floor_cleaner: "Bodenreiniger", prod_pack_milk: "Milch 6L Pack", prod_liter_milk: "Liter Milch",
            prod_lentils_can: "Linsen Dose", prod_chickpeas: "Kichererbsen", prod_olives_can: "Oliven Glas", prod_tuna_can: "Thunfisch Dose"
        },
        pt: {
            btn_cart: "Carrinho", search_ph: "🔍 Procurar produto...", app_heading: "Orçamento Familiar",
            tab_food: "ALIMENTAÇÃO", tab_home: "CASA E OUTROS", all_supers: "Supermercado",
            cart_progress_lbl: "No carrinho:", btn_add_cart_short: "+ carro",
            dup_freq_warn: "⚠️ «{prod}» já está nos favoritos.",
            btn_share_whatsapp_short: "Partilhar WhatsApp",
            btn_import_hist_freq: "Importar Favoritos",
            hist_import_added: "📌 {count} importados ({super})",
            hist_import_all_exist: "ℹ️ Todos já estão nos favoritos.",
            rem_super_title: "Confirmar Supermercado", rem_super_select_lbl: "Em qual supermercado guardar?",
            rem_super_confirm_btn: "Confirmar",
            rem_super_msg_single: "Guardar <strong>{prod}</strong> ({precio}) em <strong>{super}</strong>.",
            rem_super_msg_batch: "Guardar <strong>{count} produtos</strong> em <strong>{super}</strong>.",
            btn_paste_ticket_alt: "Talão digital? Colar aqui", paste_modal_title: "Colar Lista ou Talão",
            paste_modal_desc: "Cole uma lista do WhatsApp ou talão digital.",
            paste_textarea_ph: "Ex.\nLeite, pão, tomates...",
            btn_paste_clip: "📋 Colar", btn_analyze_text: "🔍 Detetar",
            btn_import_to_cart: "🛒 Adicionar ao Carrinho", btn_import_to_freq: "📌 Guardar nos Favoritos",
            paste_empty_warn: "Cole um produto primeiro", cat_switch_lbl: "Categoria:",
            cat_fruit: "Fruta", cat_veg: "Legumes", cat_meat: "Carne", cat_fish: "Peixe", cat_milk: "Leite", cat_dairy: "Laticínios", cat_coldcuts: "Charcutaria", cat_bread: "Padaria", cat_pantry: "Massa/Arroz", cat_eggs: "Ovos",
            cat_oils: "Azeite/Óleo", cat_canned: "Conservas", cat_coffee: "Café/Cacau", cat_drinks: "Bebidas", cat_snacks: "Doces/Snacks", cat_frozen: "Congelados", cat_cleaning: "Limpeza", cat_hygiene: "Higiene", cat_paper: "Papel/Vários", cat_pets: "Animais",
            btn_pay: "PAGAR", pay_modal_title: "💳 Guardar Compra", pay_modal_sub: "Onde compraste?", btn_confirm_save: "Guardar",
            btn_show_loyalty_pay: "Mostrar Cartão", loyalty_modal_title: "💳 Cartões", loyalty_empty: "Sem cartões.",
            loyalty_tip_box: "💡 Mostre o código na caixa:",
            btn_upload_card: "📸 Foto Cartão", btn_delete_card: "🗑️ Apagar", btn_back_cards: "← Ver Todos", card_saved_ok: "💳 Guardado!",
            dup_cart_title: "Já está no carrinho", dup_cart_msg: "Já tem <strong>{prod}</strong> ({qty}). Adicionar <strong>{add}</strong>?", btn_add_anyway: "+ Adicionar",
            move_cat_title: "Mudar Categoria", move_cat_sub: "Escolha:", btn_move_now: "Mover", moved_cat_toast: "📂 Movido para {cat}",
            geo_locating: "📍 GPS...", geo_detected_ok: "📍 GPS: {super} ({dist}m)",
            geo_doubt_multi: "⚠️ {count} lojas perto:", geo_unknown_place: "📍 Novo local:", geo_saved_here: "📍 GPS guardado para {super}",
            cafe_title: "☕ Apoiar projeto", cafe_desc: "<strong>SuperMart</strong> é gratuita e sem anúncios.",
            pay_revolut: "💳 Cartão / Google Pay", pay_paypal: "🅿️ PayPal", btn_buy_coffee_subtle: "Apoiar",
            tut_title: "📖 Como usar SuperMart v3.6.9", tut_step1_b: "Rápido:", tut_step1: "Escolha o supermercado em cima.",
            tut_step2_b: "Na loja:", tut_step2: "Toque em <b>🛒</b> para ver por corredores.",
            tut_step3_scan_b: "📷 Câmara e 💳 Cartões:", tut_step3_scan: "Use 💳 e 📷 para fotos.",
            tut_step3_b: "Orçamento:", tut_step3: "A barra muda de cor.",
            tut_step4_b: "No fim:", tut_step4: "Toque em <b>PAGAR</b>.",
            btn_understood: "Entendi!", calc_title: "🧮 Calculadora", calc_use: "📋 Usar", offer_title: "⚖️ Preço / Kg:", price_label: "Preço:", grams_label: "Gramas:", units_label: "Qtd:",
            frequents_sub: "⚡ Favoritos (🏠 Em casa | + carro | ✏️):", add_product_sub: "📝 Novo:",
            name_ph: "Produto...", price_ph: "Preço €", btn_save_list: "Guardar",
            edit_prod_title: "✏️ Editar", edit_prod_name: "Nome:", edit_prod_price: "Preço (€):", edit_prod_cat: "Categoria:", edit_prod_super: "Loja:", btn_save: "Guardar",
            cart_title: "🛒 Carrinho", btn_share_cart: "Partilhar WhatsApp", hist_title: "📜 Histórico",
            settings_title: "⚙️ Definições", supers_manage_title: "🏪 Lojas (Máx 5):", super_name_ph: "Ex. Lidl, Continente...", btn_add_short: "Adicionar",
            lang_select_label: "🌐 Idioma:", budget_limit_label: "Limite (€):",
            btn_save_limit: "Guardar", btn_view_hist: "📜 Histórico", danger_zone: "⚠️ PERIGO", btn_clear_hist: "Apagar Histórico",
            switch_aisles_label: "🛒 Por Corredores:", sync_title: "📱 Sincronização:",
            sync_share_warning: "ℹ️ Mesma chave = lista partilhada.",
            btn_copy_key: "Copiar", btn_link_device: "Associar", btn_unlink_device: "Desassociar",
            link_modal_desc: "Cole a chave (usr_...).", btn_link_now: "Associar",
            zone_entrance: "Zona 1: Frescos", zone_dry: "Zona 2: Despensa", zone_cold: "Zona 3: Frio e Carne", zone_home: "Zona 4: Casa", zone_checkout: "Zona 5: Congelados",
            scanner_super_label: "🏪 Loja:", btn_open_camera: "Câmara", btn_open_gallery: "Foto", btn_snap_photo: "Tirar Foto",
            photo_tip: "Foque bem os preços", ocr_local_tip: "Local",
            acc_items_title: "Produtos:", btn_add_more_photos: "Mais fotos", btn_cancel: "Cancelar", btn_import_app: "Importar!",
            in_cart_badge: "no carro:", general_super: "Geral", no_frequents: "Sem favoritos.",
            no_prod_super_msg: "Sem produtos para esta loja.",
            search_view_btn: "Ver", search_open_btn: "Abrir", search_not_found: "Não encontrado.",
            ocr_analyzing: "A analisar...", ocr_no_prices: "Sem preços claros.", ocr_read_error: "Erro na leitura",
            last_purchase_lbl: "Última compra", tap_view_list: "Ver lista", no_recent_purchases: "Sem compras recentes.",
            month_spent_lbl: "Gasto este mês", cart_empty_msg: "Carrinho vazio.", no_saved_history: "Sem histórico.",
            btn_reorder: "Voltar a comprar", saved_history_toast: "Guardado!",
            prod_apples: "Maçãs", prod_bananas: "Bananas", prod_tomatoes: "Tomates", prod_lettuce: "Alface",
            prod_chicken_breast: "Peito de Frango", prod_minced_meat: "Carne Picada", prod_detergent: "Detergente",
            prod_floor_cleaner: "Detergente de Chão", prod_pack_milk: "Pack de Leite 6L", prod_liter_milk: "Litro de Leite",
            prod_lentils_can: "Lentilhas em Lata", prod_chickpeas: "Grão de Bico", prod_olives_can: "Azeitonas em Frasco", prod_tuna_can: "Atum em Lata"
        },
        ca: {
            btn_cart: "Carro", search_ph: "🔍 Cerca producte (ex. julivert, tomàquet)...", app_heading: "Despesa Familiar",
            tab_food: "ALIMENTACIÓ", tab_home: "LLAR I VARIS", all_supers: "Supermercat",
            cart_progress_lbl: "Al cistell:", btn_add_cart_short: "+ carro",
            dup_freq_warn: "⚠️ «{prod}» ja és als favorits.",
            btn_share_whatsapp_short: "Compartir WhatsApp",
            btn_import_hist_freq: "Importar a Favorits",
            hist_import_added: "📌 {count} nous importats a Favorits ({super})",
            hist_import_all_exist: "ℹ️ Tots els productes ja són a Favorits.",
            rem_super_title: "Confirmar Supermercat", rem_super_select_lbl: "A quin supermercat vols desar-ho?",
            rem_super_confirm_btn: "Confirmar i Desar",
            rem_super_msg_single: "Desaràs <strong>{prod}</strong> ({precio}) a <strong>{super}</strong>.",
            rem_super_msg_batch: "Desaràs <strong>{count} productes</strong> a <strong>{super}</strong>.",
            btn_paste_ticket_alt: "Tiquet digital? Enganxa'l aquí", paste_modal_title: "Enganxar Llista o Tiquet",
            paste_modal_desc: "Enganxa una llista de WhatsApp o tiquet digital.",
            paste_textarea_ph: "Ex.\nLlet, pa, tomàquets...",
            btn_paste_clip: "📋 Enganxar", btn_analyze_text: "🔍 Detectar",
            btn_import_to_cart: "🛒 Afegir al Carro", btn_import_to_freq: "📌 Desar a Favorits",
            paste_empty_warn: "Enganxa primer algun producte", cat_switch_lbl: "Categoria:",
            cat_fruit: "Fruita", cat_veg: "Verdura", cat_meat: "Carn", cat_fish: "Peix", cat_milk: "Llet", cat_dairy: "Làctics", cat_coldcuts: "Embotits", cat_bread: "Pa/Brioixeria", cat_pantry: "Llegums/Pasta/Arròs", cat_eggs: "Ous",
            cat_oils: "Olis", cat_canned: "Conserves", cat_coffee: "Cafè/Cacau", cat_drinks: "Begudes", cat_snacks: "Dolços/Snacks", cat_frozen: "Congelats", cat_cleaning: "Neteja", cat_hygiene: "Higiene", cat_paper: "Paper/Varis", cat_pets: "Mascotes",
            btn_pay: "PAGAR", pay_modal_title: "💳 Desar Compra", pay_modal_sub: "A quin supermercat has comprat?", btn_confirm_save: "Desar Tiquet",
            btn_show_loyalty_pay: "Mostrar Targeta de Punts", loyalty_modal_title: "💳 Targetes", loyalty_empty: "Encara no tens targetes.",
            loyalty_tip_box: "💡 Mostra el codi a caixa:",
            btn_upload_card: "📸 Foto Targeta", btn_delete_card: "🗑️ Esborrar", btn_back_cards: "← Totes les Targetes", card_saved_ok: "💳 Targeta desada!",
            dup_cart_title: "Ja és al carro", dup_cart_msg: "Ja tens <strong>{prod}</strong> ({qty}). Afegir-ne <strong>{add}</strong> més?", btn_add_anyway: "+ Afegir",
            move_cat_title: "Canviar Categoria", move_cat_sub: "Tria la categoria:", btn_move_now: "Moure Aquí", moved_cat_toast: "📂 Mogut a {cat}",
            geo_locating: "📍 Localitzant per GPS...", geo_detected_ok: "📍 GPS: {super} ({dist}m)",
            geo_doubt_multi: "⚠️ {count} súpers a prop:", geo_unknown_place: "📍 Lloc nou:", geo_saved_here: "📍 GPS desat per {super}",
            cafe_title: "☕ Donar suport", cafe_desc: "<strong>SuperMart</strong> és gratuïta i sense anuncis.",
            pay_revolut: "💳 Targeta / Google Pay", pay_paypal: "🅿️ PayPal", btn_buy_coffee_subtle: "Donar suport",
            tut_title: "📖 Com usar SuperMart v3.6.9", tut_step1_b: "Apunta ràpid:", tut_step1: "Tria el teu supermercat a dalt.",
            tut_step2_b: "Al súper:", tut_step2: "Toca <b>🛒</b> per veure per passadissos.",
            tut_step3_scan_b: "📷 Càmera i 💳 Targetes:", tut_step3_scan: "Toca 💳 per la targeta i 📷 per detectar productes.",
            tut_step3_b: "Control de despesa:", tut_step3: "El semàfor canvia de color.",
            tut_step4_b: "Al final:", tut_step4: "Prem <b>PAGAR</b> per desar.",
            btn_understood: "Entès!", calc_title: "🧮 Calculadora", calc_use: "📋 Usar", offer_title: "⚖️ Preu / Kg:", price_label: "Preu:", grams_label: "Grams:", units_label: "Uts:",
            frequents_sub: "⚡ Favorits (🏠 A casa | + carro | ✏️):", add_product_sub: "📝 Apuntar Producte:",
            name_ph: "Producte...", price_ph: "Preu €", btn_save_list: "Desar",
            edit_prod_title: "✏️ Editar", edit_prod_name: "Nom:", edit_prod_price: "Preu (€):", edit_prod_cat: "Categoria:", edit_prod_super: "Supermercat:", btn_save: "Desar",
            cart_title: "🛒 Carro", btn_share_cart: "Compartir WhatsApp", hist_title: "📜 Historial",
            settings_title: "⚙️ Configuració", supers_manage_title: "🏪 Supermercats (Màx. 5):", super_name_ph: "Ex. Mercadona, Lidl...", btn_add_short: "Afegir",
            lang_select_label: "🌐 Idioma:", budget_limit_label: "Límit (€):",
            btn_save_limit: "Desar Límit", btn_view_hist: "📜 Veure Historial", danger_zone: "⚠️ PERILL", btn_clear_hist: "Esborrar Historial",
            switch_aisles_label: "🛒 Per Passadissos:", sync_title: "📱 Sincronització:",
            sync_share_warning: "ℹ️ Mateixa clau = llista compartida.",
            btn_copy_key: "Copiar Clau", btn_link_device: "Vincular", btn_unlink_device: "Desvincular",
            link_modal_desc: "Enganxa la clau (usr_...).", btn_link_now: "Vincular",
            zone_entrance: "Zona 1: Entrada i Frescos", zone_dry: "Zona 2: Rebost", zone_cold: "Zona 3: Fred i Carn", zone_home: "Zona 4: Llar i Higiene", zone_checkout: "Zona 5: Congelats",
            scanner_super_label: "🏪 Assignar al supermercat:", btn_open_camera: "Obrir Càmera", btn_open_gallery: "Pujar Foto", btn_snap_photo: "Fer Foto",
            photo_tip: "Enfoca bé els preus", ocr_local_tip: "Local",
            acc_items_title: "Productes:", btn_add_more_photos: "Una altra foto", btn_cancel: "Cancel·lar", btn_import_app: "Importar!",
            in_cart_badge: "al carro:", general_super: "General", no_frequents: "Sense favorits.",
            no_prod_super_msg: "No hi ha productes per aquest súper.",
            search_view_btn: "Veure", search_open_btn: "Obrir", search_not_found: "No trobat. Prem + carro.",
            ocr_analyzing: "Analitzant...", ocr_no_prices: "Sense preus clars.", ocr_read_error: "Error de lectura",
            last_purchase_lbl: "Última compra", tap_view_list: "Toca per veure", no_recent_purchases: "Sense compres recents.",
            month_spent_lbl: "Despesa del mes", cart_empty_msg: "El carro és buit.", no_saved_history: "Sense historial.",
            btn_reorder: "Tornar a comprar", saved_history_toast: "Desat!",
            prod_apples: "Pomes", prod_bananas: "Plàtans", prod_tomatoes: "Tomàquets", prod_lettuce: "Enciam",
            prod_chicken_breast: "Pit de Pollastre", prod_minced_meat: "Carn Picada", prod_detergent: "Detergent",
            prod_floor_cleaner: "Fregaterres", prod_pack_milk: "Pack Llet 6L", prod_liter_milk: "Llitre Llet",
            prod_lentils_can: "Llenties de Pot", prod_chickpeas: "Cigrons", prod_olives_can: "Olives de Pot", prod_tuna_can: "Tonyina en Llauna"
        }
    };

    let langKey = 'es';
    let t = i18n[langKey];

    // --- CATÁLOGO DE CATEGORÍAS (10 en Alimentación + 10 en Hogar y Varios) ---
    const CATEGORIAS = [
        { id: 'Fruta', i18n: 'cat_fruit', icon: 'fas fa-apple-alt f', tab: 1, zona: 1 },
        { id: 'Verdura', i18n: 'cat_veg', icon: 'fas fa-carrot f', tab: 1, zona: 1 },
        { id: 'Carnicería', i18n: 'cat_meat', icon: 'fas fa-drumstick-bite c', tab: 1, zona: 3 },
        { id: 'Pescadería', i18n: 'cat_fish', icon: 'fas fa-fish l', tab: 1, zona: 3 },
        { id: 'Leche', i18n: 'cat_milk', icon: 'fas fa-bottle-droplet l', tab: 1, zona: 3 },
        { id: 'Lácteos', i18n: 'cat_dairy', icon: 'fas fa-cheese l', tab: 1, zona: 3 },
        { id: 'Embutidos', i18n: 'cat_coldcuts', icon: 'fas fa-bacon c', tab: 1, zona: 3 },
        { id: 'Pan/Bollería', i18n: 'cat_bread', icon: 'fas fa-bread-slice d', tab: 1, zona: 1 },
        { id: 'Legumbres/Pasta/Arroz', i18n: 'cat_pantry', icon: 'fas fa-bowl-rice d', tab: 1, zona: 2 },
        { id: 'Huevos', i18n: 'cat_eggs', icon: 'fas fa-egg d', tab: 1, zona: 2 },
        { id: 'Aceites', i18n: 'cat_oils', icon: 'fas fa-oil-can d', tab: 2, zona: 2 },
        { id: 'Conservas/Aceitunas', i18n: 'cat_canned', icon: 'fas fa-jar d', tab: 2, zona: 2 },
        { id: 'Café/Cacao', i18n: 'cat_coffee', icon: 'fas fa-mug-hot d', tab: 2, zona: 2 },
        { id: 'Bebidas', i18n: 'cat_drinks', icon: 'fas fa-wine-bottle l', tab: 2, zona: 2 },
        { id: 'Dulces/Snacks', i18n: 'cat_snacks', icon: 'fas fa-cookie f', tab: 2, zona: 2 },
        { id: 'Congelados', i18n: 'cat_frozen', icon: 'fas fa-snowflake l', tab: 2, zona: 5 },
        { id: 'Limpieza', i18n: 'cat_cleaning', icon: 'fas fa-broom h', tab: 2, zona: 4 },
        { id: 'Higiene', i18n: 'cat_hygiene', icon: 'fas fa-pump-soap h', tab: 2, zona: 4 },
        { id: 'Papel/Varios', i18n: 'cat_paper', icon: 'fas fa-toilet-paper h', tab: 2, zona: 4 },
        { id: 'Mascotas', i18n: 'cat_pets', icon: 'fas fa-paw h', tab: 2, zona: 4 }
    ];

    function escaparHTML(str) {
        if (str === undefined || str === null) return '';
        return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function obtenerNombreCat(catId) {
        const c = CATEGORIAS.find(x => x.id === catId);
        return c ? (t[c.i18n] || catId) : catId;
    }

    function obtenerZonaCat(catId) {
        const c = CATEGORIAS.find(x => x.id === catId);
        return c ? c.zona : 2;
    }

    function normalizarNombre(str) {
        return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    }

    function claveBorradoHabitual(cat, nombre, superm) {
        return `${cat}__${normalizarNombre(nombre)}__${normalizarNombre(superm || 'General')}`;
    }

    function renderCategorias() {
        const p1 = document.getElementById('p1');
        const p2 = document.getElementById('p2');
        const gridPas = document.getElementById('grid-pasillos');
        if (!p1 || !p2 || !gridPas) return;
        p1.innerHTML = ''; p2.innerHTML = ''; gridPas.innerHTML = '';

        CATEGORIAS.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = 'boton';
            btn.onclick = () => abrirModalCat(cat.id);
            btn.innerHTML = `<i class="${cat.icon}"></i><span>${escaparHTML(obtenerNombreCat(cat.id))}</span><span class="subtotal-tag" id="sub-${CSS.escape(cat.id)}">0.00€</span>`;
            if (cat.tab === 1) p1.appendChild(btn);
            else p2.appendChild(btn);
        });

        const zonas = [
            { num: 1, key: 'zone_entrance' },
            { num: 2, key: 'zone_dry' },
            { num: 3, key: 'zone_cold' },
            { num: 4, key: 'zone_home' },
            { num: 5, key: 'zone_checkout' }
        ];
        zonas.forEach(z => {
            const tit = document.createElement('div');
            tit.className = 'titulo-zona-seccion';
            tit.textContent = t[z.key] || `Zona ${z.num}`;
            gridPas.appendChild(tit);
            CATEGORIAS.filter(c => c.zona === z.num).forEach(cat => {
                const btn = document.createElement('button');
                btn.className = 'boton';
                btn.onclick = () => abrirModalCat(cat.id);
                btn.innerHTML = `<i class="${cat.icon}"></i><span>${escaparHTML(obtenerNombreCat(cat.id))}</span><span class="subtotal-tag" id="sub-pas-${CSS.escape(cat.id)}">0.00€</span>`;
                gridPas.appendChild(btn);
            });
        });
    }

    // --- ESTADO GLOBAL ---
    let misSupermercados = ['Mercadona', 'Lidl', 'Carrefour'];
    let supermercadoFiltro = 'Mercadona';
    let ubicacionesSupermercados = {};
    let tarjetasFidelizacion = {};
    let carrosPorSuper = {};
    let carroActual = [];
    let habituales = {};
    let borradosHabituales = [];
    let historialCompras = [];
    let limitePresupuesto = 150;
    let modoPasillos = false;
    let unidadesSeleccionadas = 1;
    let categoriaActiva = null;
    let tamanoLetraIdx = 1;
    const tamanosLetra = [12, 14, 16, 18];
    let historialDeshacer = [];
    let itemsEscanerAcumulados = [];
    let itemsPegadosDetectados = [];
    let pendienteDuplicadoCarro = null;
    let pendienteRecordatorio = null;
    let streamCamaraVivo = null;
    let superTarjetaActiva = null;

    window.userIdActual = null;
    window.esperandoPrimeraDescarga = false;

    // --- INDEXEDDB ---
    const DB_NAME = 'SuperMartDB';
    const DB_STORE = 'kv';
    let idbInstance = null;

    function abrirIDB() {
        return new Promise((resolve) => {
            if (idbInstance) return resolve(idbInstance);
            try {
                const req = indexedDB.open(DB_NAME, 1);
                req.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
                };
                req.onsuccess = (e) => { idbInstance = e.target.result; resolve(idbInstance); };
                req.onerror = () => resolve(null);
            } catch (e) { resolve(null); }
        });
    }

    async function leerDB(clave) {
        const db = await abrirIDB();
        if (db) {
            return new Promise((resolve) => {
                try {
                    const tx = db.transaction(DB_STORE, 'readonly');
                    const req = tx.objectStore(DB_STORE).get(clave);
                    req.onsuccess = () => {
                        if (req.result !== undefined) resolve(req.result);
                        else {
                            try {
                                const ls = localStorage.getItem(clave);
                                resolve(ls !== null ? JSON.parse(ls) : undefined);
                            } catch (e) { resolve(undefined); }
                        }
                    };
                    req.onerror = () => resolve(undefined);
                } catch (e) { resolve(undefined); }
            });
        }
        try {
            const ls = localStorage.getItem(clave);
            return ls !== null ? JSON.parse(ls) : undefined;
        } catch (e) { return undefined; }
    }

    function guardarSoloLocalDB(clave, valor) {
        abrirIDB().then(db => {
            if (db) {
                try {
                    const tx = db.transaction(DB_STORE, 'readwrite');
                    tx.objectStore(DB_STORE).put(valor, clave);
                } catch (e) {}
            }
        });
    }

    function guardarDB(clave, valor, sincronizar = true) {
        guardarSoloLocalDB(clave, valor);
        if (sincronizar && typeof window.sincronizarCloud === 'function') {
            window.sincronizarCloud(clave, valor);
        }
    }

    // --- HABITUALES POR DEFECTO Y DEDUPLICACIÓN ---
    function crearHabitualesDefecto() {
        return {
            'Fruta': [
                { nombre: t.prod_apples, precio: 1.99, supermercado: 'General', enCasa: false },
                { nombre: t.prod_bananas, precio: 1.79, supermercado: 'General', enCasa: false }
            ],
            'Verdura': [
                { nombre: t.prod_tomatoes, precio: 2.15, supermercado: 'General', enCasa: false },
                { nombre: t.prod_lettuce, precio: 1.10, supermercado: 'General', enCasa: false }
            ],
            'Carnicería': [
                { nombre: t.prod_chicken_breast, precio: 5.50, supermercado: 'General', enCasa: false },
                { nombre: t.prod_minced_meat, precio: 4.80, supermercado: 'General', enCasa: false }
            ],
            'Leche': [
                { nombre: t.prod_pack_milk, precio: 5.70, supermercado: 'General', enCasa: false },
                { nombre: t.prod_liter_milk, precio: 0.95, supermercado: 'General', enCasa: false }
            ],
            'Legumbres/Pasta/Arroz': [
                { nombre: t.prod_lentils_can, precio: 0.85, supermercado: 'General', enCasa: false },
                { nombre: t.prod_chickpeas, precio: 0.95, supermercado: 'General', enCasa: false }
            ],
            'Conservas/Aceitunas': [
                { nombre: t.prod_olives_can, precio: 1.25, supermercado: 'General', enCasa: false },
                { nombre: t.prod_tuna_can, precio: 3.10, supermercado: 'General', enCasa: false }
            ],
            'Limpieza': [
                { nombre: t.prod_detergent, precio: 6.95, supermercado: 'General', enCasa: false },
                { nombre: t.prod_floor_cleaner, precio: 1.65, supermercado: 'General', enCasa: false }
            ]
        };
    }

    function deduplicarHabitualesGlobal(obj) {
        const res = {};
        const setBorrados = new Set(Array.isArray(borradosHabituales) ? borradosHabituales : []);
        for (let cat in obj) {
            if (!Array.isArray(obj[cat])) continue;
            const vistos = new Set();
            res[cat] = [];
            obj[cat].forEach(it => {
                if (!it || !it.nombre) return;
                const sup = it.supermercado || 'General';
                const kDel = claveBorradoHabitual(cat, it.nombre, sup);
                if (setBorrados.has(kDel)) return;
                const k = `${normalizarNombre(it.nombre)}__${normalizarNombre(sup)}`;
                if (vistos.has(k)) return;
                vistos.add(k);
                res[cat].push({
                    nombre: String(it.nombre).trim(),
                    precio: parseFloat(it.precio) || 0,
                    supermercado: sup,
                    enCasa: !!it.enCasa
                });
            });
        }
        return res;
    }

    function resolverSupermercadoActivo(val) {
        if (!val || val === 'ALL') return misSupermercados[0] || 'Mercadona';
        const match = misSupermercados.find(s => normalizarNombre(s) === normalizarNombre(val));
        return match || misSupermercados[0] || val;
    }

    function obtenerClaveCarroActivo() {
        return resolverSupermercadoActivo(supermercadoFiltro);
    }

    function deduplicarCarroActual(arr) {
        if (!Array.isArray(arr)) return [];
        const res = [];
        arr.forEach(it => {
            if (!it || !it.nombre) return;
            const p = parseFloat(it.precio) || 0;
            const u = Math.max(1, parseInt(it.unidades, 10) || 1);
            const cat = it.categoria || 'Ajuste';
            if (cat === 'Ajuste') {
                res.push({ nombre: it.nombre, precio: p, unidades: u, categoria: cat, comprado: !!it.comprado });
                return;
            }
            const ex = res.find(x => x.categoria === cat && normalizarNombre(x.nombre) === normalizarNombre(it.nombre));
            if (ex) {
                ex.unidades += u;
                if (p > 0) ex.precio = p;
                ex.comprado = ex.comprado || !!it.comprado;
            } else {
                res.push({ nombre: String(it.nombre).trim(), precio: p, unidades: u, categoria: cat, comprado: !!it.comprado });
            }
        });
        return res;
    }

    function sanitizarMapaCarros(mapa) {
        const res = {};
        if (!mapa || typeof mapa !== 'object') return res;
        for (let k in mapa) {
            if (Array.isArray(mapa[k])) res[k] = deduplicarCarroActual(mapa[k]);
        }
        return res;
    }

    function cargarCarroDeSuperActivo() {
        const clave = obtenerClaveCarroActivo();
        if (!Array.isArray(carrosPorSuper[clave])) carrosPorSuper[clave] = [];
        carroActual = carrosPorSuper[clave];
    }

    function guardarCarroActual() {
        const clave = obtenerClaveCarroActivo();
        carrosPorSuper[clave] = carroActual;
        guardarDB('carros_por_super_v360', carrosPorSuper);
        guardarDB('carro_temp', carroActual, false);
    }

    // --- TOAST Y CONFIRMACIÓN PROPIA (SIN ALERT/CONFIRM/PROMPT) ---
    let toastTimer = null;
    function mostrarToast(msg, tipo = 'exito') {
        const el = document.getElementById('toast');
        if (!el) return;
        el.textContent = msg;
        el.className = tipo === 'info' ? 'toast-info' : 'toast-exito';
        el.style.display = 'block';
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { el.style.display = 'none'; }, 2800);
    }

    let callbackConfirmarAccion = null;
    function pedirConfirmacion(titulo, mensajeHTML, textoOk, onConfirm) {
        document.getElementById('confirmar-titulo').textContent = titulo;
        document.getElementById('confirmar-mensaje').innerHTML = mensajeHTML;
        const btnOk = document.getElementById('confirmar-btn-ok');
        btnOk.textContent = textoOk || 'Confirmar';
        callbackConfirmarAccion = onConfirm;
        btnOk.onclick = () => {
            cerrarModal('modal-confirmar-accion');
            if (typeof callbackConfirmarAccion === 'function') callbackConfirmarAccion();
            callbackConfirmarAccion = null;
        };
        abrirModal('modal-confirmar-accion');
    }

    // --- MODALES ---
    function abrirModal(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.add('active');
        if (id === 'modal-desglose') renderDesglose();
        if (id === 'modal-historial') renderHistorialDetallado();
        if (id === 'modal-ajustes') renderAjustes();
        if (id === 'modal-pagar') prepararModalPagar();
    }

    function cerrarModal(id) {
        const el = document.getElementById(id);
        if (el) el.classList.remove('active');
    }

    function cerrarModalNovedades() {
        cerrarModal('modal-novedades');
        guardarSoloLocalDB('novedades_v369_visto', true);
    }

    function confirmarTutorial() {
        cerrarModal('modal-tutorial');
        guardarSoloLocalDB('tutorial_visto', true);
    }

    // --- IDIOMA ---
    function aplicarIdioma() {
        t = i18n[langKey] || i18n.es;
        document.documentElement.lang = langKey;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const k = el.getAttribute('data-i18n');
            if (t[k] !== undefined) el.innerHTML = t[k];
        });
        document.querySelectorAll('[data-i18n-ph]').forEach(el => {
            const k = el.getAttribute('data-i18n-ph');
            if (t[k] !== undefined) el.placeholder = t[k];
        });
        const sel = document.getElementById('selector-idioma');
        if (sel) sel.value = langKey;
        renderCategorias();
        actualizar(true);
    }

    function cambiarIdiomaManual(nuevoLang) {
        if (!i18n[nuevoLang]) return;
        langKey = nuevoLang;
        guardarSoloLocalDB('supermart_lang', langKey);
        aplicarIdioma();
        mostrarToast('🌐 ' + nuevoLang.toUpperCase(), 'info');
    }

    // --- APARIENCIA Y TABS ---
    function ciclarTamanoLetra() {
        tamanoLetraIdx = (tamanoLetraIdx + 1) % tamanosLetra.length;
        const px = tamanosLetra[tamanoLetraIdx] + 'px';
        document.documentElement.style.setProperty('--fuente-btn', px);
        guardarSoloLocalDB('tamano_letra_idx', tamanoLetraIdx);
        mostrarToast(`Aa: ${px}`, 'info');
    }

    function toggleModoNoche() {
        document.body.classList.toggle('noche');
        guardarSoloLocalDB('modo_noche', document.body.classList.contains('noche'));
    }

    function cambiarTab(n) {
        document.getElementById('t1').classList.toggle('active', n === 1);
        document.getElementById('t2').classList.toggle('active', n === 2);
        document.getElementById('p1').classList.toggle('active', n === 1);
        document.getElementById('p2').classList.toggle('active', n === 2);
    }

    function aplicarModoVista() {
        document.getElementById('vista-clasica').style.display = modoPasillos ? 'none' : 'block';
        document.getElementById('vista-pasillos').style.display = modoPasillos ? 'block' : 'none';
        document.getElementById('contenedor-tabs').style.display = modoPasillos ? 'none' : 'flex';
        const sw = document.getElementById('switch-pasillos');
        if (sw) sw.checked = modoPasillos;
    }

    function toggleModoPasillos(val) {
        modoPasillos = !!val;
        guardarDB('modo_pasillos_v270', modoPasillos);
        aplicarModoVista();
        actualizar(true);
    }

    // --- BARRA DE SUPERMERCADOS ---
    function renderBarraSupermercados() {
        const sel = document.getElementById('select-super-filtro');
        if (sel) {
            sel.innerHTML = misSupermercados.map(s => `<option value="${escaparHTML(s)}" ${s === supermercadoFiltro ? 'selected' : ''}>${escaparHTML(s)}</option>`).join('');
        }
        const btnCard = document.getElementById('btn-tarjeta-header');
        if (btnCard) {
            btnCard.classList.toggle('tiene-tarjeta', !!tarjetasFidelizacion[supermercadoFiltro]);
        }
        ['nuevo-super', 'edit-hab-super', 'select-super-escaner', 'select-super-pegar', 'select-recordatorio-super'].forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;
            const valPrev = el.value;
            let opts = misSupermercados.map(s => `<option value="${escaparHTML(s)}">${escaparHTML(s)}</option>`).join('');
            opts += `<option value="General">${escaparHTML(t.general_super || 'General')}</option>`;
            el.innerHTML = opts;
            if (valPrev && Array.from(el.options).some(o => o.value === valPrev)) el.value = valPrev;
            else el.value = supermercadoFiltro;
        });
    }

    function seleccionarSuperFiltro(nuevo) {
        supermercadoFiltro = resolverSupermercadoActivo(nuevo);
        try { localStorage.setItem('supermart_super_filtro', supermercadoFiltro); } catch (e) {}
        guardarDB('supermart_super_filtro', supermercadoFiltro);
        cargarCarroDeSuperActivo();
        renderBarraSupermercados();
        actualizar(true);
        mostrarToast(`🏪 ${supermercadoFiltro}`, 'info');
    }

    // --- ACTUALIZAR TOTALES Y UI ---
    function actualizar(omitirGuardar = false) {
        let total = 0;
        let totalItems = 0;
        const subPorCat = {};

        carroActual.forEach(it => {
            const sub = (parseFloat(it.precio) || 0) * (parseInt(it.unidades, 10) || 1);
            total += sub;
            totalItems += (parseInt(it.unidades, 10) || 1);
            const cat = it.categoria || 'Ajuste';
            subPorCat[cat] = (subPorCat[cat] || 0) + sub;
        });

        document.getElementById('total').textContent = total.toFixed(2) + '€';
        document.getElementById('status').textContent = `Límite: ${limitePresupuesto.toFixed(2)}€`;

        const badge = document.getElementById('badge-total-carro');
        const btnCarro = document.getElementById('btn-carro-principal');
        if (badge) badge.textContent = totalItems;
        if (btnCarro) btnCarro.classList.toggle('con-items', totalItems > 0);

        const barra = document.getElementById('barra-progreso');
        if (barra) {
            const pct = Math.min(100, Math.max(0, (total / (limitePresupuesto || 150)) * 100));
            barra.style.width = pct + '%';
            barra.style.background = pct >= 90 ? 'var(--rojo)' : (pct >= 70 ? '#f39c12' : 'var(--verde)');
        }

        CATEGORIAS.forEach(cat => {
            const val = (subPorCat[cat.id] || 0).toFixed(2) + '€';
            const e1 = document.getElementById(`sub-${CSS.escape(cat.id)}`);
            const e2 = document.getElementById(`sub-pas-${CSS.escape(cat.id)}`);
            if (e1) e1.textContent = val;
            if (e2) e2.textContent = val;
        });

        renderUltimaCompraBanner();
        if (!omitirGuardar) guardarCarroActual();
    }

    function renderUltimaCompraBanner() {
        const box = document.getElementById('hist-list-texto');
        if (!box) return;
        if (!historialCompras.length) {
            box.innerHTML = `<b>${escaparHTML(t.last_purchase_lbl)}:</b> ${escaparHTML(t.no_recent_purchases)}`;
            return;
        }
        const u = historialCompras[0];
        box.innerHTML = `<b>${escaparHTML(t.last_purchase_lbl)}:</b> ${escaparHTML(u.supermercado)} · <b>${(parseFloat(u.total) || 0).toFixed(2)}€</b> <small>(${escaparHTML(u.fecha)})</small><br><small style="opacity:0.8;">${escaparHTML(t.tap_view_list)}</small>`;
    }

    // --- SUMAR / DESHACER ---
    function guardarEstadoDeshacer() {
        historialDeshacer.push(JSON.parse(JSON.stringify(carroActual)));
        if (historialDeshacer.length > 20) historialDeshacer.shift();
    }

    function sumar(nombre, precio, categoria, unidades = 1, forzar = false) {
        const p = parseFloat(precio) || 0;
        const u = Math.max(1, parseInt(unidades, 10) || 1);
        const cat = categoria || 'Ajuste';

        if (!forzar && cat !== 'Ajuste') {
            const existente = carroActual.find(x => x.categoria === cat && normalizarNombre(x.nombre) === normalizarNombre(nombre));
            if (existente) {
                pendienteDuplicadoCarro = { nombre, precio: p, categoria: cat, unidades: u };
                const msg = (t.dup_cart_msg || '').replace('{prod}', escaparHTML(nombre)).replace('{qty}', existente.unidades).replace('{add}', u);
                document.getElementById('texto-duplicado-carro').innerHTML = msg;
                abrirModal('modal-duplicado-carro');
                return;
            }
        }

        guardarEstadoDeshacer();
        const ex = cat !== 'Ajuste' ? carroActual.find(x => x.categoria === cat && normalizarNombre(x.nombre) === normalizarNombre(nombre)) : null;
        if (ex) {
            ex.unidades += u;
            if (p > 0) ex.precio = p;
        } else {
            carroActual.push({ nombre: String(nombre).trim(), precio: p, unidades: u, categoria: cat, comprado: false });
        }
        actualizar();
        mostrarToast(`✓ ${nombre} (+${u})`);
    }

    function confirmarSumarDuplicado() {
        cerrarModal('modal-duplicado-carro');
        if (pendienteDuplicadoCarro) {
            const d = pendienteDuplicadoCarro;
            pendienteDuplicadoCarro = null;
            sumar(d.nombre, d.precio, d.categoria, d.unidades, true);
        }
    }

    function deshacer() {
        if (!historialDeshacer.length) {
            mostrarToast('Nada que deshacer', 'info');
            return;
        }
        carroActual = historialDeshacer.pop();
        actualizar();
        mostrarToast('↩️ Deshecho', 'info');
    }

    // --- BUSCADOR ---
    function limpiarBuscador() {
        const inp = document.getElementById('buscador');
        const sug = document.getElementById('sugerencias');
        const btn = document.getElementById('btn-limpiar-buscador');
        if (inp) inp.value = '';
        if (sug) sug.style.display = 'none';
        if (btn) btn.style.display = 'none';
    }

    function filtrarProductos() {
        const inp = document.getElementById('buscador');
        const sug = document.getElementById('sugerencias');
        const btn = document.getElementById('btn-limpiar-buscador');
        const q = normalizarNombre(inp.value);
        btn.style.display = inp.value ? 'flex' : 'none';
        if (q.length < 1) { sug.style.display = 'none'; return; }

        const resultados = [];
        for (let cat in habituales) {
            (habituales[cat] || []).forEach(it => {
                if (normalizarNombre(it.nombre).includes(q)) {
                    resultados.push({ ...it, categoria: cat });
                }
            });
        }

        let html = '';
        resultados.slice(0, 12).forEach(r => {
            html += `<div class="sugerencia-item">
                <div class="sugerencia-texto" onclick="abrirModalCat('${escaparHTML(r.categoria)}'); limpiarBuscador();">
                    <strong>${escaparHTML(r.nombre)}</strong><br>
                    <small style="color:#666;">${escaparHTML(obtenerNombreCat(r.categoria))} · ${(parseFloat(r.precio) || 0).toFixed(2)}€ · ${escaparHTML(r.supermercado || 'General')}</small>
                </div>
                <div class="sugerencia-acciones">
                    <button class="btn-sug-carro" onclick="sumar('${escaparHTML(r.nombre)}', ${parseFloat(r.precio) || 0}, '${escaparHTML(r.categoria)}', 1); limpiarBuscador();">${escaparHTML(t.btn_add_cart_short)}</button>
                    <button class="btn-sug-ver" onclick="abrirModalCat('${escaparHTML(r.categoria)}'); limpiarBuscador();">${escaparHTML(t.search_view_btn)}</button>
                </div>
            </div>`;
        });

        if (!resultados.length) {
            const nombreRaw = inp.value.trim();
            html = `<div class="sugerencia-item">
                <div class="sugerencia-texto"><small>${escaparHTML(t.search_not_found)}</small></div>
                <button class="btn-sug-carro" onclick="sumar('${escaparHTML(nombreRaw)}', 0, 'Ajuste', 1); limpiarBuscador();">${escaparHTML(t.btn_add_cart_short)}</button>
            </div>`;
        }

        sug.innerHTML = html;
        sug.style.display = 'block';
    }

    // --- MODAL CATEGORÍA Y FRECUENTES ---
    function setU(n, btn) {
        unidadesSeleccionadas = n;
        document.querySelectorAll('.modal-u-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
    }

    function abrirModalCat(catId) {
        categoriaActiva = catId;
        unidadesSeleccionadas = 1;
        document.querySelectorAll('.modal-u-btn').forEach((b, i) => b.classList.toggle('active', i === 0));
        document.getElementById('modal-cat-titulo').textContent = obtenerNombreCat(catId);
        const selCat = document.getElementById('select-cambiar-cat-modal');
        if (selCat) {
            selCat.innerHTML = CATEGORIAS.map(c => `<option value="${escaparHTML(c.id)}" ${c.id === catId ? 'selected' : ''}>${escaparHTML(obtenerNombreCat(c.id))}</option>`).join('');
        }
        renderBarraSupermercados();
        renderFrecuentes();
        abrirModal('modal-cat');
    }

    function cambiarCategoriaDesdeModal(nuevaCat) {
        abrirModalCat(nuevaCat);
    }

    function renderFrecuentes() {
        const cont = document.getElementById('lista-frecuentes');
        if (!cont || !categoriaActiva) return;
        const lista = habituales[categoriaActiva] || [];
        if (!lista.length) {
            cont.innerHTML = `<p style="font-size:12px; opacity:0.7;">${escaparHTML(t.no_frequents)}</p>`;
            return;
        }
        const activos = lista.map((it, idx) => ({ it, idx })).filter(x => {
            const s = x.it.supermercado || 'General';
            return s === 'General' || normalizarNombre(s) === normalizarNombre(supermercadoFiltro);
        });
        if (!activos.length) {
            cont.innerHTML = `<p style="font-size:12px; opacity:0.7;">${escaparHTML(t.no_prod_super_msg)}</p>`;
            return;
        }

        cont.innerHTML = activos.map(({ it, idx }) => {
            const enCarro = carroActual.find(x => x.categoria === categoriaActiva && normalizarNombre(x.nombre) === normalizarNombre(it.nombre));
            const supTag = (it.supermercado === 'General') ? `<span class="badge-respaldo-tag">${escaparHTML(t.general_super)}</span>` : `<span class="badge-super-tag">${escaparHTML(it.supermercado)}</span>`;
            const badgeCarro = enCarro ? `<span class="badge-en-carro">${escaparHTML(t.in_cart_badge)} ${enCarro.unidades}</span>` : '';
            const badgeCasa = it.enCasa ? `<span class="badge-en-casa">🏠</span>` : '';
            return `<div class="item-habitual-card ${it.enCasa ? 'en-casa' : ''}">
                <div class="item-habitual-info">
                    <div style="font-size:14px; font-weight:bold;">${badgeCasa}${badgeCarro}${escaparHTML(it.nombre)}${supTag}</div>
                    <span class="item-habitual-precio-badge">${(parseFloat(it.precio) || 0).toFixed(2)}€</span>
                </div>
                <div class="item-habitual-acciones">
                    <button class="btn-mini ${it.enCasa ? 'btn-en-casa-activo' : ''}" onclick="toggleEnCasaHabitual(${idx})" title="En casa">🏠</button>
                    <button class="btn-mini btn-add-carro-freq" onclick="sumar('${escaparHTML(it.nombre)}', ${parseFloat(it.precio) || 0}, '${escaparHTML(categoriaActiva)}', unidadesSeleccionadas)">${escaparHTML(t.btn_add_cart_short)}</button>
                    <button class="btn-mini" onclick="abrirEditarHabitual(${idx})" title="Editar">✏️</button>
                    <button class="btn-mini" style="background:rgba(192,57,43,0.16); color:var(--rojo);" onclick="borrarHabitual(${idx})" title="Borrar">🗑️</button>
                </div>
            </div>`;
        }).join('');
    }

    function toggleEnCasaHabitual(idx) {
        if (!categoriaActiva || !habituales[categoriaActiva] || !habituales[categoriaActiva][idx]) return;
        habituales[categoriaActiva][idx].enCasa = !habituales[categoriaActiva][idx].enCasa;
        guardarDB('habituales_v130', habituales);
        renderFrecuentes();
    }

    function borrarHabitual(idx) {
        if (!categoriaActiva || !habituales[categoriaActiva] || !habituales[categoriaActiva][idx]) return;
        const it = habituales[categoriaActiva][idx];
        pedirConfirmacion('Eliminar de Frecuentes', `¿Borrar <strong>${escaparHTML(it.nombre)}</strong> de forma definitiva?`, 'Borrar', () => {
            const kDel = claveBorradoHabitual(categoriaActiva, it.nombre, it.supermercado || 'General');
            if (!borradosHabituales.includes(kDel)) borradosHabituales.push(kDel);
            guardarDB('borrados_habituales_v368', borradosHabituales);
            habituales[categoriaActiva].splice(idx, 1);
            guardarDB('habituales_v130', habituales);
            renderFrecuentes();
            mostrarToast(`🗑️ ${it.nombre}`, 'info');
        });
    }

    function abrirEditarHabitual(idx) {
        if (!categoriaActiva || !habituales[categoriaActiva] || !habituales[categoriaActiva][idx]) return;
        const it = habituales[categoriaActiva][idx];
        document.getElementById('edit-hab-index').value = idx;
        document.getElementById('edit-hab-nombre').value = it.nombre;
        document.getElementById('edit-hab-precio').value = (parseFloat(it.precio) || 0).toFixed(2);
        const selCat = document.getElementById('edit-hab-cat');
        selCat.innerHTML = CATEGORIAS.map(c => `<option value="${escaparHTML(c.id)}" ${c.id === categoriaActiva ? 'selected' : ''}>${escaparHTML(obtenerNombreCat(c.id))}</option>`).join('');
        renderBarraSupermercados();
        document.getElementById('edit-hab-super').value = it.supermercado || 'General';
        abrirModal('modal-editar-habitual');
    }

    function guardarEdicionHabitual() {
        const idx = parseInt(document.getElementById('edit-hab-index').value, 10);
        const nuevoNombre = document.getElementById('edit-hab-nombre').value.trim();
        const nuevoPrecio = parseFloat(document.getElementById('edit-hab-precio').value) || 0;
        const nuevaCat = document.getElementById('edit-hab-cat').value;
        const nuevoSup = document.getElementById('edit-hab-super').value || 'General';
        if (!nuevoNombre) return mostrarToast('Escribe un nombre', 'info');

        const it = habituales[categoriaActiva][idx];
        habituales[categoriaActiva].splice(idx, 1);
        if (!Array.isArray(habituales[nuevaCat])) habituales[nuevaCat] = [];
        habituales[nuevaCat].push({ nombre: nuevoNombre, precio: nuevoPrecio, supermercado: nuevoSup, enCasa: !!it.enCasa });
        habituales = deduplicarHabitualesGlobal(habituales);
        guardarDB('habituales_v130', habituales);
        cerrarModal('modal-editar-habitual');
        renderFrecuentes();
        mostrarToast('✓ Guardado');
    }

    // --- RECORDATORIO DE SUPERMERCADO AL GUARDAR ---
    function solicitarGuardarNuevoEnLista() {
        const nombre = document.getElementById('nuevo-nombre').value.trim();
        const precio = parseFloat(document.getElementById('nuevo-precio').value) || 0;
        const sup = document.getElementById('nuevo-super').value || supermercadoFiltro;
        if (!nombre) return mostrarToast('Escribe el nombre del producto', 'info');

        const existe = (habituales[categoriaActiva] || []).some(x => normalizarNombre(x.nombre) === normalizarNombre(nombre) && normalizarNombre(x.supermercado || 'General') === normalizarNombre(sup));
        if (existe) {
            return mostrarToast((t.dup_freq_warn || '').replace('{prod}', nombre), 'info');
        }

        pendienteRecordatorio = { tipo: 'single', nombre, precio, categoria: categoriaActiva, supermercado: sup };
        renderBarraSupermercados();
        document.getElementById('select-recordatorio-super').value = sup;
        actualizarTextoRecordatorioSuper();
        abrirModal('modal-recordatorio-super');
    }

    function actualizarTextoRecordatorioSuper() {
        if (!pendienteRecordatorio) return;
        const sup = document.getElementById('select-recordatorio-super').value;
        const box = document.getElementById('texto-recordatorio-super');
        if (pendienteRecordatorio.tipo === 'single') {
            box.innerHTML = (t.rem_super_msg_single || '').replace('{prod}', escaparHTML(pendienteRecordatorio.nombre)).replace('{precio}', pendienteRecordatorio.precio.toFixed(2) + '€').replace('{super}', escaparHTML(sup));
        } else {
            box.innerHTML = (t.rem_super_msg_batch || '').replace('{count}', pendienteRecordatorio.items.length).replace('{super}', escaparHTML(sup));
        }
    }

    function cancelarRecordatorioSuper() {
        pendienteRecordatorio = null;
        cerrarModal('modal-recordatorio-super');
    }

    function confirmarRecordatorioSuper() {
        if (!pendienteRecordatorio) return;
        const sup = document.getElementById('select-recordatorio-super').value || supermercadoFiltro;
        const p = pendienteRecordatorio;
        pendienteRecordatorio = null;
        cerrarModal('modal-recordatorio-super');

        if (p.tipo === 'single') {
            if (!Array.isArray(habituales[p.categoria])) habituales[p.categoria] = [];
            const kDel = claveBorradoHabitual(p.categoria, p.nombre, sup);
            borradosHabituales = borradosHabituales.filter(x => x !== kDel);
            guardarDB('borrados_habituales_v368', borradosHabituales);
            habituales[p.categoria].push({ nombre: p.nombre, precio: p.precio, supermercado: sup, enCasa: false });
            habituales = deduplicarHabitualesGlobal(habituales);
            guardarDB('habituales_v130', habituales);
            document.getElementById('nuevo-nombre').value = '';
            document.getElementById('nuevo-precio').value = '';
            renderFrecuentes();
            mostrarToast(`✓ ${p.nombre} guardado`);
        } else if (p.tipo === 'ocr_batch') {
            p.items.forEach(it => {
                sumar(it.nombre, it.precio, it.categoria || 'Ajuste', it.unidades || 1, true);
                if (it.categoria && it.categoria !== 'Ajuste') {
                    if (!Array.isArray(habituales[it.categoria])) habituales[it.categoria] = [];
                    habituales[it.categoria].push({ nombre: it.nombre, precio: it.precio, supermercado: sup, enCasa: false });
                }
            });
            habituales = deduplicarHabitualesGlobal(habituales);
            guardarDB('habituales_v130', habituales);
            itemsEscanerAcumulados = [];
            cerrarModalEscaner();
            mostrarToast(`✓ ${p.items.length} importados`);
        }
    }

    // --- DESGLOSE DEL CARRO (pendientes arriba, marcados y categorías completadas abajo) ---
    function renderDesglose() {
        const cont = document.getElementById('lista-carro');
        if (!cont) return;
        document.getElementById('titulo-modal-carro').textContent = `🛒 ${supermercadoFiltro}`;
        if (!carroActual.length) {
            cont.innerHTML = `<p style="text-align:center; opacity:0.7;">${escaparHTML(t.cart_empty_msg)}</p>`;
            return;
        }
        const total = carroActual.reduce((s, x) => s + (parseFloat(x.precio) || 0) * (parseInt(x.unidades, 10) || 1), 0);
        const comprados = carroActual.filter(x => x.comprado).length;
        let html = `<div class="carro-progreso-barra"><span>${escaparHTML(t.cart_progress_lbl)} ${comprados}/${carroActual.length}</span><span>${total.toFixed(2)}€</span></div>`;

        const grupos = {};
        carroActual.forEach((it, idx) => {
            const cat = it.categoria || 'Ajuste';
            if (!grupos[cat]) grupos[cat] = [];
            grupos[cat].push({ it, idx });
        });

        const categoriasOrdenadas = Object.keys(grupos).sort((a, b) => {
            const aOk = grupos[a].every(x => x.it.comprado);
            const bOk = grupos[b].every(x => x.it.comprado);
            if (aOk !== bOk) return aOk ? 1 : -1;
            return obtenerZonaCat(a) - obtenerZonaCat(b);
        });

        categoriasOrdenadas.forEach(cat => {
            const arr = [...grupos[cat]].sort((a, b) => {
                if (!!a.it.comprado !== !!b.it.comprado) return a.it.comprado ? 1 : -1;
                return a.idx - b.idx;
            });
            const todosOk = arr.every(x => x.it.comprado);
            html += `<div class="carro-cat-grupo ${todosOk ? 'grupo-completado' : ''}">
                <div class="carro-cat-titulo"><span>${todosOk ? '✅ ' : ''}${escaparHTML(obtenerNombreCat(cat))}</span><span>${arr.length}</span></div>`;
            arr.forEach(({ it, idx }) => {
                const sub = ((parseFloat(it.precio) || 0) * (parseInt(it.unidades, 10) || 1)).toFixed(2);
                html += `<div class="item-carro ${it.comprado ? 'completado' : ''}">
                    <button class="btn-check-carro ${it.comprado ? 'activo' : ''}" onclick="toggleCheckCarro(${idx})">${it.comprado ? '✓' : '○'}</button>
                    <div style="flex:1; min-width:0;">
                        <strong>${escaparHTML(it.nombre)}</strong><br>
                        <div class="qty-stepper-carro">
                            <button class="btn-qty-mini" onclick="cambiarQtyCarro(${idx}, -1)">-</button>
                            <span style="font-size:12px; font-weight:bold; min-width:16px; text-align:center;">${it.unidades}</span>
                            <button class="btn-qty-mini" onclick="cambiarQtyCarro(${idx}, 1)">+</button>
                        </div>
                        <small style="margin-left:6px;">${sub}€</small>
                    </div>
                    <button class="btn-mini" style="background:rgba(192,57,43,0.14); color:var(--rojo);" onclick="eliminarDeCarro(${idx})">🗑️</button>
                </div>`;
            });
            html += `</div>`;
        });
        cont.innerHTML = html;
    }

    function toggleCheckCarro(idx) {
        if (!carroActual[idx]) return;
        carroActual[idx].comprado = !carroActual[idx].comprado;
        guardarCarroActual();
        renderDesglose();
    }

    function cambiarQtyCarro(idx, delta) {
        if (!carroActual[idx]) return;
        const n = (parseInt(carroActual[idx].unidades, 10) || 1) + delta;
        if (n <= 0) { carroActual.splice(idx, 1); } else { carroActual[idx].unidades = n; }
        actualizar();
        renderDesglose();
    }

    function eliminarDeCarro(idx) {
        if (!carroActual[idx]) return;
        guardarEstadoDeshacer();
        carroActual.splice(idx, 1);
        actualizar();
        renderDesglose();
    }

    function compartirListaActivaWhatsApp() {
        if (!carroActual.length) return mostrarToast(t.cart_empty_msg, 'info');
        const lineas = carroActual.map(it => `${it.comprado ? '✅' : '▫️'} ${it.unidades}x ${it.nombre} (${((parseFloat(it.precio) || 0) * it.unidades).toFixed(2)}€)`);
        const total = carroActual.reduce((s, x) => s + (parseFloat(x.precio) || 0) * x.unidades, 0);
        const msg = `🛒 *SuperMart — ${supermercadoFiltro}*\n\n${lineas.join('\n')}\n\n*Total: ${total.toFixed(2)}€*`;
        window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    }

    // --- PAGAR, GPS E HISTORIAL ---
    function prepararModalPagar() {
        const inp = document.getElementById('input-supermercado');
        if (inp) inp.value = supermercadoFiltro;
        const cont = document.getElementById('botones-rapidos-pagar');
        if (cont) {
            cont.innerHTML = misSupermercados.map(s => `<button type="button" class="btn-mini" style="background:var(--azul); color:white;" onclick="document.getElementById('input-supermercado').value='${escaparHTML(s)}'">${escaparHTML(s)}</button>`).join('');
        }
        detectarSuperPorGPS();
    }

    function distanciaMetros(lat1, lon1, lat2, lon2) {
        const R = 6371000;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }

    function detectarSuperPorGPS() {
        const box = document.getElementById('geo-status-pagar');
        if (!box || !navigator.geolocation) return;
        box.style.display = 'flex';
        box.className = 'geo-badge-box';
        box.textContent = t.geo_locating;
        navigator.geolocation.getCurrentPosition((pos) => {
            const { latitude, longitude } = pos.coords;
            const cercanos = [];
            for (let s in ubicacionesSupermercados) {
                const u = ubicacionesSupermercados[s];
                if (!u) continue;
                const d = distanciaMetros(latitude, longitude, u.lat, u.lng);
                if (d <= 250) cercanos.push({ super: s, dist: Math.round(d) });
            }
            cercanos.sort((a, b) => a.dist - b.dist);
            if (cercanos.length === 1) {
                document.getElementById('input-supermercado').value = cercanos[0].super;
                box.textContent = (t.geo_detected_ok || '').replace('{super}', cercanos[0].super).replace('{dist}', cercanos[0].dist);
            } else if (cercanos.length > 1) {
                box.className = 'geo-badge-box geo-duda';
                box.textContent = (t.geo_doubt_multi || '').replace('{count}', cercanos.length);
            } else {
                box.textContent = t.geo_unknown_place;
            }
        }, () => { box.style.display = 'none'; }, { timeout: 6000, maximumAge: 60000 });
    }

    function confirmarGuardadoCompra() {
        const sup = (document.getElementById('input-supermercado').value || supermercadoFiltro).trim();
        const total = carroActual.reduce((s, x) => s + (parseFloat(x.precio) || 0) * x.unidades, 0);
        if (!carroActual.length || total === 0) return mostrarToast(t.cart_empty_msg, 'info');

        const now = new Date();
        const entry = {
            id: Date.now(),
            fecha: now.toLocaleDateString('es-ES'),
            hora: now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
            supermercado: sup,
            total: Number(total.toFixed(2)),
            items: JSON.parse(JSON.stringify(carroActual))
        };
        historialCompras.unshift(entry);
        if (historialCompras.length > 50) historialCompras = historialCompras.slice(0, 50);
        guardarDB('compras_detalladas_v150', historialCompras);

        carroActual = [];
        guardarCarroActual();
        cerrarModal('modal-pagar');
        actualizar();
        mostrarToast(t.saved_history_toast);
    }

    function toggleDetalleHistorial(idx) {
        const d = document.getElementById(`hdet-${idx}`);
        const f = document.getElementById(`hflecha-${idx}`);
        if (!d) return;
        const abierto = d.style.display === 'block';
        d.style.display = abierto ? 'none' : 'block';
        if (f) f.textContent = abierto ? '▾' : '▴';
    }

    function eliminarCompraHistorial(idx) {
        const c = historialCompras[idx];
        if (!c) return;
        pedirConfirmacion('Eliminar Compra', `¿Borrar la compra de <strong>${escaparHTML(c.supermercado)}</strong> (${(parseFloat(c.total) || 0).toFixed(2)}€ · ${escaparHTML(c.fecha)})?`, 'Eliminar', () => {
            historialCompras.splice(idx, 1);
            guardarDB('compras_detalladas_v150', historialCompras);
            renderHistorialDetallado();
            renderUltimaCompraBanner();
            mostrarToast('🗑️ Compra eliminada', 'info');
        });
    }

    function renderHistorialDetallado() {
        const cont = document.getElementById('lista-historial-detallado');
        if (!cont) return;
        if (!historialCompras.length) {
            cont.innerHTML = `<p style="text-align:center; opacity:0.7;">${escaparHTML(t.no_saved_history)}</p>`;
            return;
        }
        cont.innerHTML = historialCompras.map((c, idx) => {
            const detalleItems = (c.items || []).map(it => `<div>• ${it.unidades}x ${escaparHTML(it.nombre)} (${((parseFloat(it.precio) || 0) * it.unidades).toFixed(2)}€)</div>`).join('');
            return `<div class="tarjeta-compra-guardada">
                <div class="tarjeta-compra-header" onclick="toggleDetalleHistorial(${idx})">
                    <span>🏪 ${escaparHTML(c.supermercado)} · <small>${escaparHTML(c.fecha)}</small></span>
                    <span style="display:inline-flex; align-items:center; gap:6px;">
                        <span>${(parseFloat(c.total) || 0).toFixed(2)}€</span>
                        <span id="hflecha-${idx}" style="font-size:13px; opacity:0.75;">▾</span>
                    </span>
                </div>
                <div class="tarjeta-compra-detalle" id="hdet-${idx}" style="display:none;">
                    ${detalleItems}
                    <div style="display:flex; gap:6px; margin-top:8px;">
                        <button class="btn-mini" style="flex:1; background:var(--verde); color:white;" onclick="recomprarHistorial(${idx})">${escaparHTML(t.btn_reorder)}</button>
                        <button class="btn-mini" style="flex:1; background:var(--azul); color:white;" onclick="importarHistorialAFrecuentes(${idx})">${escaparHTML(t.btn_import_hist_freq)}</button>
                        <button class="btn-mini" style="background:rgba(192,57,43,0.16); color:var(--rojo); padding:6px 10px;" onclick="eliminarCompraHistorial(${idx})" title="Eliminar compra">🗑️</button>
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    function recomprarHistorial(idx) {
        const c = historialCompras[idx];
        if (!c || !Array.isArray(c.items)) return;
        c.items.forEach(it => sumar(it.nombre, it.precio, it.categoria || 'Ajuste', it.unidades || 1, true));
        cerrarModal('modal-historial');
        abrirModal('modal-desglose');
    }

    function importarHistorialAFrecuentes(idx) {
        const c = historialCompras[idx];
        if (!c || !Array.isArray(c.items)) return;
        let nuevos = 0;
        c.items.forEach(it => {
            const cat = it.categoria && it.categoria !== 'Ajuste' ? it.categoria : 'Legumbres/Pasta/Arroz';
            if (!Array.isArray(habituales[cat])) habituales[cat] = [];
            const existe = habituales[cat].some(x => normalizarNombre(x.nombre) === normalizarNombre(it.nombre) && normalizarNombre(x.supermercado || 'General') === normalizarNombre(c.supermercado));
            if (!existe) {
                habituales[cat].push({ nombre: it.nombre, precio: parseFloat(it.precio) || 0, supermercado: c.supermercado, enCasa: false });
                nuevos++;
            }
        });
        if (nuevos > 0) {
            guardarDB('habituales_v130', habituales);
            mostrarToast((t.hist_import_added || '').replace('{count}', nuevos).replace('{super}', c.supermercado));
        } else {
            mostrarToast(t.hist_import_all_exist, 'info');
        }
    }

    function abrirHistorialDirecto() {
        cerrarModal('modal-ajustes');
        abrirModal('modal-historial');
    }

    function vaciarHistorial() {
        pedirConfirmacion('Borrar Historial', '¿Seguro que quieres borrar todo el historial de compras?', 'Borrar todo', () => {
            historialCompras = [];
            guardarDB('compras_detalladas_v150', historialCompras);
            renderUltimaCompraBanner();
            mostrarToast('Historial borrado', 'info');
        });
    }

    // --- TARJETAS DE FIDELIZACIÓN ---
    function abrirTarjetasFidelizacion() {
        superTarjetaActiva = null;
        renderModalTarjetas();
        abrirModal('modal-tarjetas');
    }

    function abrirTarjetaDesdePagar() {
        cerrarModal('modal-pagar');
        superTarjetaActiva = document.getElementById('input-supermercado').value || supermercadoFiltro;
        renderModalTarjetas();
        abrirModal('modal-tarjetas');
    }

    function renderModalTarjetas() {
        const cont = document.getElementById('contenido-modal-tarjetas');
        if (!cont) return;
        if (superTarjetaActiva) {
            const img = tarjetasFidelizacion[superTarjetaActiva];
            cont.innerHTML = `<button class="btn-mini" style="margin-bottom:10px;" onclick="superTarjetaActiva=null; renderModalTarjetas();">${escaparHTML(t.btn_back_cards)}</button>
                <h4 style="margin:4px 0;">${escaparHTML(superTarjetaActiva)}</h4>
                <div class="tarjeta-visor-blanco">${img ? `<img src="${img}" alt="Tarjeta">` : `<p style="color:#666;">${escaparHTML(t.loyalty_empty)}</p>`}</div>
                <p style="font-size:12px;">${escaparHTML(t.loyalty_tip_box)}</p>
                <div style="display:flex; gap:8px;">
                    <button class="btn-mini" style="flex:1; background:var(--azul); color:white; padding:10px;" onclick="document.getElementById('input-foto-tarjeta').click();">${escaparHTML(t.btn_upload_card)}</button>
                    ${img ? `<button class="btn-mini" style="background:var(--rojo); color:white; padding:10px;" onclick="borrarTarjetaSuper('${escaparHTML(superTarjetaActiva)}')">${escaparHTML(t.btn_delete_card)}</button>` : ''}
                </div>`;
            return;
        }
        cont.innerHTML = `<div class="grid-tarjetas-stocard">${misSupermercados.map(s => {
            const img = tarjetasFidelizacion[s];
            return `<div class="card-stocard-item ${img ? 'con-foto' : ''}" onclick="superTarjetaActiva='${escaparHTML(s)}'; renderModalTarjetas();">
                ${img ? `<img src="${img}" alt="${escaparHTML(s)}">` : `<div class="card-stocard-placeholder">💳</div>`}
                <strong style="font-size:13px;">${escaparHTML(s)}</strong>
            </div>`;
        }).join('')}</div>`;
    }

    function procesarFotoTarjeta(event) {
        const file = event.target.files && event.target.files[0];
        if (!file || !superTarjetaActiva) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            tarjetasFidelizacion[superTarjetaActiva] = e.target.result;
            guardarSoloLocalDB('tarjetas_fidelizacion_v310', tarjetasFidelizacion);
            renderBarraSupermercados();
            renderModalTarjetas();
            mostrarToast(t.card_saved_ok);
        };
        reader.readAsDataURL(file);
        event.target.value = '';
    }

    function borrarTarjetaSuper(s) {
        delete tarjetasFidelizacion[s];
        guardarSoloLocalDB('tarjetas_fidelizacion_v310', tarjetasFidelizacion);
        renderBarraSupermercados();
        renderModalTarjetas();
    }

    // --- CALCULADORA ---
    let calcExpr = '0';
    function calcInput(val) {
        const disp = document.getElementById('calc-display');
        if (val === 'C') { calcExpr = '0'; }
        else if (val === '=') {
            try {
                const safe = calcExpr.replace(/[^0-9+\-*/.]/g, '');
                const res = Function(`"use strict"; return (${safe})`)();
                calcExpr = Number.isFinite(res) ? String(Number(res.toFixed(2))) : '0';
            } catch (e) { calcExpr = '0'; }
        } else {
            calcExpr = calcExpr === '0' && val !== '.' ? String(val) : calcExpr + val;
        }
        if (disp) disp.textContent = calcExpr;
    }

    function usarResultadoCalc() {
        const val = parseFloat(calcExpr) || 0;
        if (val > 0) {
            sumar('Ajuste', val, 'Ajuste', 1, true);
            cerrarModal('modal-calc');
        }
    }

    function calcularPrecioKilo() {
        const p = parseFloat(document.getElementById('of-precio').value) || 0;
        const g = parseFloat(document.getElementById('of-gramos').value) || 0;
        if (p <= 0 || g <= 0) return mostrarToast('Introduce precio y gramos', 'info');
        const kg = (p / g) * 1000;
        mostrarToast(`⚖️ ${kg.toFixed(2)} € / Kg`, 'info');
    }

    // --- PEGAR LISTA / TICKET DIGITAL ---
    function abrirModalPegarTexto() {
        renderBarraSupermercados();
        abrirModal('modal-pegar-texto');
    }

    async function pegarDesdePortapapeles() {
        try {
            const txt = await navigator.clipboard.readText();
            document.getElementById('textarea-pegar-lista').value = txt;
            mostrarToast('📋 Pegado', 'info');
        } catch (e) {
            mostrarToast('Mantén pulsado y pega manualmente', 'info');
        }
    }

    function analizarTextoPegado() {
        const raw = document.getElementById('textarea-pegar-lista').value.trim();
        if (!raw) return mostrarToast(t.paste_empty_warn, 'info');
        const partes = raw.split(/[\n,;]+/).map(x => x.trim()).filter(Boolean);
        itemsPegadosDetectados = partes.map(line => {
            const match = line.match(/(\d+[.,]\d{1,2})/);
            const precio = match ? parseFloat(match[1].replace(',', '.')) : 0;
            const nombre = line.replace(/\d+[.,]\d{1,2}\s*€?/g, '').trim();
            return nombre ? { nombre, precio, categoria: 'Ajuste', unidades: 1 } : null;
        }).filter(Boolean);
        document.getElementById('contador-pegar-detectados').textContent = itemsPegadosDetectados.length;
        document.getElementById('lista-pegar-detectados').innerHTML = itemsPegadosDetectados.map(it => `<div>• <strong>${escaparHTML(it.nombre)}</strong> ${it.precio > 0 ? it.precio.toFixed(2) + '€' : ''}</div>`).join('');
        document.getElementById('preview-pegar-contenedor').style.display = 'block';
    }

    function importarTextoPegado(destino) {
        const sup = document.getElementById('select-super-pegar').value || supermercadoFiltro;
        if (!itemsPegadosDetectados.length) return;
        if (destino === 'carro') {
            itemsPegadosDetectados.forEach(it => sumar(it.nombre, it.precio, it.categoria, 1, true));
        } else {
            if (!Array.isArray(habituales['Legumbres/Pasta/Arroz'])) habituales['Legumbres/Pasta/Arroz'] = [];
            itemsPegadosDetectados.forEach(it => habituales['Legumbres/Pasta/Arroz'].push({ nombre: it.nombre, precio: it.precio, supermercado: sup, enCasa: false }));
            habituales = deduplicarHabitualesGlobal(habituales);
            guardarDB('habituales_v130', habituales);
        }
        document.getElementById('textarea-pegar-lista').value = '';
        document.getElementById('preview-pegar-contenedor').style.display = 'none';
        cerrarModal('modal-pegar-texto');
        mostrarToast(`✓ ${itemsPegadosDetectados.length} importados`);
    }

    // --- ESCÁNER DE TICKETS (OCR LOCAL) ---
    function abrirModalEscaner() {
        renderBarraSupermercados();
        abrirModal('modal-escaner');
    }

    function detenerCamaraEnVivo() {
        if (streamCamaraVivo) {
            streamCamaraVivo.getTracks().forEach(tr => tr.stop());
            streamCamaraVivo = null;
        }
        const visor = document.getElementById('visor-camara-vivo');
        if (visor) visor.style.display = 'none';
    }

    function cerrarModalEscaner() {
        detenerCamaraEnVivo();
        cerrarModal('modal-escaner');
    }

    async function abrirCamaraTicket() {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            try {
                streamCamaraVivo = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
                const video = document.getElementById('video-camara-ticket');
                video.srcObject = streamCamaraVivo;
                document.getElementById('visor-camara-vivo').style.display = 'block';
                return;
            } catch (e) {}
        }
        document.getElementById('input-camara-directa').click();
    }

    function abrirGaleriaTicket() {
        document.getElementById('input-foto-ticket').click();
    }

    function capturarFrameCamaraVivo() {
        const video = document.getElementById('video-camara-ticket');
        if (!video) return;
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0);
        detenerCamaraEnVivo();
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        ejecutarOCRTicket(dataUrl);
    }

    function procesarFotoTicket(event) {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => ejecutarOCRTicket(e.target.result);
        reader.readAsDataURL(file);
        event.target.value = '';
    }

    async function ejecutarOCRTicket(dataUrl) {
        document.getElementById('img-vista-previa').src = dataUrl;
        document.getElementById('vista-previa-contenedor').style.display = 'block';
        const loader = document.getElementById('loader-escaner');
        loader.style.display = 'block';
        document.getElementById('texto-progreso-ocr').textContent = t.ocr_analyzing;
        try {
            const res = await Tesseract.recognize(dataUrl, 'spa');
            const lineas = (res.data.text || '').split('\n').map(x => x.trim()).filter(Boolean);
            let detectados = 0;
            lineas.forEach(l => {
                const m = l.match(/(.+?)\s+(\d+[.,]\d{2})\s*€?$/);
                if (m) {
                    const nombre = m[1].trim();
                    const precio = parseFloat(m[2].replace(',', '.'));
                    if (nombre.length >= 2 && precio > 0 && precio < 500) {
                        itemsEscanerAcumulados.push({ nombre, precio, categoria: 'Ajuste', unidades: 1 });
                        detectados++;
                    }
                }
            });
            document.getElementById('total-detectados').textContent = itemsEscanerAcumulados.length;
            document.getElementById('lista-items-detectados').innerHTML = itemsEscanerAcumulados.map(it => `<div>• ${escaparHTML(it.nombre)} — <b>${it.precio.toFixed(2)}€</b></div>`).join('');
            document.getElementById('contenedor-resultados-ticket').style.display = itemsEscanerAcumulados.length ? 'block' : 'none';
            document.getElementById('btn-guardar-ticket').disabled = !itemsEscanerAcumulados.length;
            if (!detectados) mostrarToast(t.ocr_no_prices, 'info');
        } catch (e) {
            mostrarToast(t.ocr_read_error, 'info');
        } finally {
            loader.style.display = 'none';
        }
    }

    function solicitarConfirmacionImportarTicket() {
        if (!itemsEscanerAcumulados.length) return;
        const sup = document.getElementById('select-super-escaner').value || supermercadoFiltro;
        pendienteRecordatorio = { tipo: 'ocr_batch', items: [...itemsEscanerAcumulados], supermercado: sup };
        renderBarraSupermercados();
        document.getElementById('select-recordatorio-super').value = sup;
        actualizarTextoRecordatorioSuper();
        abrirModal('modal-recordatorio-super');
    }

    // --- AJUSTES Y SINCRONIZACIÓN ---
    function renderAjustes() {
        const contSupers = document.getElementById('lista-supers-ajustes');
        if (contSupers) {
            contSupers.innerHTML = misSupermercados.map((s, idx) => `<div class="super-item-ajustes">
                <span>🏪 ${escaparHTML(s)}</span>
                <div style="display:flex; gap:4px;">
                    <button class="btn-mini" onclick="guardarGPSSuper('${escaparHTML(s)}')" title="Guardar GPS aquí">📍</button>
                    ${misSupermercados.length > 1 ? `<button class="btn-mini" style="background:rgba(192,57,43,0.16); color:var(--rojo);" onclick="eliminarSupermercado(${idx})">✕</button>` : ''}
                </div>
            </div>`).join('');
        }
        document.getElementById('input-limite').value = limitePresupuesto;
        document.getElementById('clave-uid-display').value = window.userIdActual || '';
        const mes = new Date().getMonth();
        const ano = new Date().getFullYear();
        const gastoMes = historialCompras.reduce((s, c) => {
            const p = (c.fecha || '').split('/');
            if (p.length === 3 && parseInt(p[1], 10) - 1 === mes && parseInt(p[2], 10) === ano) return s + (parseFloat(c.total) || 0);
            return s;
        }, 0);
        document.getElementById('resumen-gasto-mes').innerHTML = `📊 ${escaparHTML(t.month_spent_lbl)}: <strong>${gastoMes.toFixed(2)}€</strong>`;
    }

    function guardarGPSSuper(s) {
        if (!navigator.geolocation) return mostrarToast('GPS no disponible', 'info');
        navigator.geolocation.getCurrentPosition((pos) => {
            ubicacionesSupermercados[s] = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            guardarDB('ubicaciones_supers_v340', ubicacionesSupermercados);
            mostrarToast((t.geo_saved_here || '').replace('{super}', s));
        }, () => mostrarToast('No se pudo obtener GPS', 'info'));
    }

    function agregarSupermercado() {
        if (misSupermercados.length >= 5) return mostrarToast('Máximo 5 supermercados', 'info');
        const val = document.getElementById('input-nuevo-super').value.trim();
        if (!val) return;
        if (misSupermercados.some(s => normalizarNombre(s) === normalizarNombre(val))) return mostrarToast('Ya existe', 'info');
        misSupermercados.push(val);
        document.getElementById('input-nuevo-super').value = '';
        guardarDB('supermercados_v330', misSupermercados);
        renderBarraSupermercados();
        renderAjustes();
    }

    function eliminarSupermercado(idx) {
        if (misSupermercados.length <= 1) return;
        misSupermercados.splice(idx, 1);
        supermercadoFiltro = resolverSupermercadoActivo(supermercadoFiltro);
        guardarDB('supermercados_v330', misSupermercados);
        renderBarraSupermercados();
        renderAjustes();
        cargarCarroDeSuperActivo();
        actualizar(true);
    }

    function guardarLimite() {
        const val = parseFloat(document.getElementById('input-limite').value) || 150;
        limitePresupuesto = val;
        guardarDB('limite_v110', limitePresupuesto);
        actualizar(true);
        mostrarToast(`✓ Límite: ${limitePresupuesto.toFixed(2)}€`);
    }

    function generarClaveUID() {
        return 'usr_' + Math.random().toString(36).substring(2, 10) + Date.now().toString(36).slice(-4);
    }

    function generarNuevaClaveCompartir() {
        pedirConfirmacion('Nueva clave', '¿Generar una nueva clave para compartir?', 'Generar', () => {
            window.userIdActual = generarClaveUID();
            guardarSoloLocalDB('supermart_uid', window.userIdActual);
            document.getElementById('clave-uid-display').value = window.userIdActual;
            if (typeof window.restaurarNube === 'function') window.restaurarNube();
            mostrarToast('✓ Nueva clave generada');
        });
    }

    async function copiarClaveUID() {
        const val = document.getElementById('clave-uid-display').value;
        try {
            await navigator.clipboard.writeText(val);
            mostrarToast('📋 Clave copiada');
        } catch (e) {
            mostrarToast(val, 'info');
        }
    }

    function compartirClaveWhatsApp() {
        const clave = window.userIdActual || document.getElementById('clave-uid-display').value;
        if (!clave) return;
        const url = `${window.location.origin}${window.location.pathname}?vincular=${encodeURIComponent(clave)}`;
        const msg = `🛒 Enlace para compartir nuestra lista en SuperMart:\n${url}\n\n(Clave manual: ${clave})`;
        window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    }

    function abrirModalVincular() {
        document.getElementById('input-clave-vincular').value = '';
        abrirModal('modal-vincular');
    }

    function ejecutarVinculacion(claveParam) {
        const clave = (claveParam || document.getElementById('input-clave-vincular').value || '').trim();
        if (!clave.startsWith('usr_')) return mostrarToast('Clave no válida (debe empezar por usr_)', 'info');
        window.userIdActual = clave;
        window.esperandoPrimeraDescarga = true;
        guardarSoloLocalDB('supermart_uid', clave);
        guardarSoloLocalDB('supermart_vinculando', true);
        cerrarModal('modal-vincular');
        if (typeof window.restaurarNube === 'function') window.restaurarNube();
        mostrarToast('🔗 Vinculando lista compartida...', 'info');
    }

    function desvincularDispositivo() {
        pedirConfirmacion('Desvincular', 'Este móvil tendrá una clave independiente.', 'Desvincular', () => {
            window.userIdActual = generarClaveUID();
            guardarSoloLocalDB('supermart_uid', window.userIdActual);
            renderAjustes();
            if (typeof window.restaurarNube === 'function') window.restaurarNube();
            mostrarToast('✓ Dispositivo desvinculado', 'info');
        });
    }

    // --- ARRANQUE ---
    async function iniciarApp() {
        if (navigator.storage && navigator.storage.persist) {
            try { navigator.storage.persist(); } catch (e) {}
        }

        const langSaved = await leerDB('supermart_lang');
        if (langSaved && i18n[langSaved]) langKey = langSaved;
        t = i18n[langKey];

        const tlIdx = await leerDB('tamano_letra_idx');
        if (typeof tlIdx === 'number') {
            tamanoLetraIdx = tlIdx % tamanosLetra.length;
            document.documentElement.style.setProperty('--fuente-btn', tamanosLetra[tamanoLetraIdx] + 'px');
        }
        const noche = await leerDB('modo_noche');
        if (noche) document.body.classList.add('noche');

        const supersSaved = await leerDB('supermercados_v330');
        if (Array.isArray(supersSaved) && supersSaved.length) misSupermercados = supersSaved;

        const filtroSaved = await leerDB('supermart_super_filtro');
        supermercadoFiltro = resolverSupermercadoActivo(filtroSaved);

        const ubiSaved = await leerDB('ubicaciones_supers_v340');
        if (ubiSaved && typeof ubiSaved === 'object') ubicacionesSupermercados = ubiSaved;

        const tarjSaved = await leerDB('tarjetas_fidelizacion_v310');
        if (tarjSaved && typeof tarjSaved === 'object') tarjetasFidelizacion = tarjSaved;

        const borrSaved = await leerDB('borrados_habituales_v368');
        if (Array.isArray(borrSaved)) borradosHabituales = borrSaved;

        const habSaved = await leerDB('habituales_v130');
        habituales = (habSaved && typeof habSaved === 'object' && Object.keys(habSaved).length) ? deduplicarHabitualesGlobal(habSaved) : crearHabitualesDefecto();

        const carrosSaved = await leerDB('carros_por_super_v360');
        if (carrosSaved && typeof carrosSaved === 'object') carrosPorSuper = sanitizarMapaCarros(carrosSaved);
        cargarCarroDeSuperActivo();

        const histSaved = await leerDB('compras_detalladas_v150');
        if (Array.isArray(histSaved)) historialCompras = histSaved;

        const limSaved = await leerDB('limite_v110');
        if (limSaved) limitePresupuesto = parseFloat(limSaved) || 150;

        const pasSaved = await leerDB('modo_pasillos_v270');
        modoPasillos = !!pasSaved;

        const params = new URLSearchParams(window.location.search);
        const vincParam = params.get('vincular');
        if (vincParam && vincParam.startsWith('usr_')) {
            window.userIdActual = vincParam.trim();
            window.esperandoPrimeraDescarga = true;
            guardarSoloLocalDB('supermart_uid', window.userIdActual);
            window.history.replaceState({}, document.title, window.location.pathname);
        } else {
            const uidSaved = await leerDB('supermart_uid');
            window.userIdActual = uidSaved || generarClaveUID();
            if (!uidSaved) guardarSoloLocalDB('supermart_uid', window.userIdActual);
        }

        aplicarIdioma();
        renderBarraSupermercados();
        aplicarModoVista();
        actualizar(true);

        if (typeof window.restaurarNube === 'function') window.restaurarNube();

        const tutVisto = await leerDB('tutorial_visto');
        if (!tutVisto) abrirModal('modal-tutorial');
        else {
            const novVisto = await leerDB('novedades_v369_visto');
            if (!novVisto) abrirModal('modal-novedades');
        }

        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('./sw.js').catch(() => {});
        }
    }

    window.addEventListener('DOMContentLoaded', iniciarApp);
