# Minecraft Jimmy Neutron

Versión web estática con catálogo compartido mediante `catalog.json`.

## Vercel
Framework: Other. Root Directory: `./`. Build, Output e Install Command vacíos.

## Publicar un mod para todos
1. Sube el archivo a `mods/`.
2. Añade una entrada en `catalog.json` con `id`, `name`, `edition` (Java o Bedrock), `kind`, `description` y `file` (por ejemplo `./mods/mi-addon.mcaddon`).
3. Haz commit en GitHub; Vercel redeplegará y todos podrán descargarlo.

Publica solo archivos que tengas permiso de distribuir y especifica las versiones compatibles.

## Pendiente de servicios externos
No incluye aún cuentas reales, roles VIP/dueño, pagos, anuncios, subida desde panel ni alojamiento de servidores. Eso requiere backend seguro, base de datos, almacenamiento y proveedor de hosting Minecraft. Vercel aloja la web, no servidores Minecraft.

No afiliado a Mojang ni Microsoft.
