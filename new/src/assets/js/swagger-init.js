(function () {
  var container = document.getElementById("swagger-ui");
  var fallback = document.getElementById("swagger-file-fallback");
  if (!container || typeof window.SwaggerUIBundle !== "function") return;

  var specUrl = new URL("../openapi.json", window.location.href).toString();
  if (window.location.protocol === "file:" && fallback) fallback.hidden = false;

  try {
    window.SwaggerUIBundle({
      url: specUrl,
      dom_id: "#swagger-ui",
      deepLinking: true,
      displayRequestDuration: true,
      filter: true,
      persistAuthorization: false,
      tryItOutEnabled: true,
      presets: [
        window.SwaggerUIBundle.presets.apis,
        window.SwaggerUIStandalonePreset
      ],
      layout: "StandaloneLayout"
    });
  } catch (error) {
    if (fallback) fallback.hidden = false;
    container.textContent = "Swagger UI could not load openapi.json. Serve the documentation with a local static server and reload this page.";
  }
}());
