$(function() {
    let todosLosVinilos = [];

    // Cargar datos al iniciar
    cargarInventario();

    function cargarInventario() {
        $.getJSON("./vinilo.json", function(data) {
            todosLosVinilos = data;
            renderizarGaleria(todosLosVinilos);
        }).fail(function() {
            $("#galeria-vinilos").html("<p class='text-danger'>Error al cargar el inventario de vinilos.</p>");
        });
    }

    // Buscador en tiempo real
    $("#busqueda").on("keyup", function() {
        const valor = $(this).val().toLowerCase();
        const filtrados = todosLosVinilos.filter(v => 
            v.album.toLowerCase().includes(valor) || 
            v.artista.toLowerCase().includes(valor)
        );
        renderizarGaleria(filtrados);
    });

    // Prevenir recarga del form
    $("#frmBuscar").submit(function(e) { e.preventDefault(); });

    function renderizarGaleria(lista) {
        let html = "";
        lista.forEach(v => {
            html += `
                <div class="col">
                    <div class="flip-card" onclick="verDetalles(${v.id})">
                        <div class="flip-card-inner">
                            <div class="flip-card-front">
                                <img src="${v.imagen}" alt="${v.album}" class="img-fluid">
                            </div>
                            <div class="flip-card-back">
                                <h5 class="card-back-title">${v.album}</h5>
                                <p class="card-back-text"><strong>Artista:</strong> ${v.artista}</p>
                                <div class="mt-3 fs-5 text-highlight">${v.precio}</div>
                                <button class="btn btn-sm btn-outline-light mt-2">VER MÁS</button>
                            </div>
                        </div>
                    </div>
                </div>`;
        });
        $("#galeria-vinilos").html(html);
    }

    // Función Global para el Modal
    window.verDetalles = function(id) {
        const v = todosLosVinilos.find(item => item.id === id);
        $("#modalCuerpo").html(`
            <div class="row p-3">
                <div class="col-md-6 d-flex justify-content-center align-items-center mb-4 p-3">
                    <img src="${v.imagen}" class="img-fluid rounded border-cyan shadow-lg" style="max-height: 400px; object-fit: contain;">
                </div>
                
                <div class="col-md-6">
                    <h2 class="retro-title text-magenta">${v.album}</h2>
                    <p class="fs-5">Tienda: <span class="text-cyan">${v.artista}</span></p>
                    
                    <div class="d-flex align-items-center mb-3">
                        <span class="text-warning me-2">★★★★★</span>
                        <span class="text-white-50 small">(Valoraciones de coleccionistas)</span>
                    </div>

                    <hr class="border-secondary">
                    
                    <div class="amazon-price-box">
                        <h3 class="text-white mb-0">${v.precio}</h3>
                        <p class="text-danger fw-bold mt-2 fs-5">No disponible por el momento (Fuera de Stock).</p>
                        <p class="text-white-50">No sabemos si este producto volverá a estar disponible, ni cuándo.</p>
                    </div>

                    <div class="bg-black p-3 border border-secondary rounded mt-4">
                        <p class="mb-1"><strong>Género:</strong> ${v.genero}</p>
                        <p class="mb-1"><strong>Año:</strong> ${v.anio}</p>
                        <p class="small text-white-50 mt-2">${v.descripcion}</p> 
                    </div>
                    
                    <button class="btn btn-secondary w-100 mt-4 py-3 fw-bold" disabled style="cursor: not-allowed;">
                        FUERA DE STOCK
                    </button>
                </div>
            </div>
        `);
        new bootstrap.Modal($("#modalVinilo")).show();
    };
    // Evitar que el formulario de contacto recargue la página y simular envío
    $("#frmContacto").submit(function(e) { 
        e.preventDefault(); 
        alert("¡Mensaje enviado con éxito! Te contactaremos pronto.");
        this.reset(); // Limpia los campos del formulario
    });
});