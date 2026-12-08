# Arquitectura

El proyecto usa **Screaming Architecture**: `src/` se organiza por capacidades del producto.

```text
src/
  products/
  categories/
  sales/
  customers/
  inventory/
```

No existen carpetas técnicas globales `controllers`, `models` ni `services`. Cada funcionalidad incluye su modelo, SQL, rutas y pantalla.
