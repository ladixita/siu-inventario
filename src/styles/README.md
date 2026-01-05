# 📁 Estructura SCSS - SIU Inventario

Este directorio contiene todos los estilos globales de la aplicación organizados según metodología ITCSS (Inverted Triangle CSS).

## 📖 Índice
- [Estructura de Carpetas](#estructura-de-carpetas)
- [Guía de Uso](#guía-de-uso)
- [Breakpoints](#breakpoints)
- [Sistema de Colores](#sistema-de-colores)
- [Sistema de Espaciado](#sistema-de-espaciado)
- [Ejemplos](#ejemplos)

---

## 📂 Estructura de Carpetas

```
src/styles/
├── _index.scss                 # 🔹 Archivo principal - importa todo
├── variables/                  # 🎨 Variables globales
│   ├── _breakpoints.scss      # Media queries responsivos
│   ├── _colors.scss           # Paleta de colores
│   ├── _spacing.scss          # Espaciados (8px system)
│   └── _typography.scss       # Tipografía (fuentes, tamaños)
├── mixins/                    # 🔧 Funciones reutilizables
│   └── _breakpoints.mixin.scss # Mixin para breakpoints
├── base/                      # 🔨 Estilos base (crear después)
│   ├── _reset.scss            # Reset CSS
│   └── _global.scss           # Estilos globales (body, html)
├── layout/                    # 📐 Layouts y contenedores
│   ├── _container.scss        # Contenedor responsivo
│   └── _grid.scss             # Sistema de grillas (12 columnas)
├── components/                # 🧩 Componentes (crear según necesites)
│   ├── _buttons.scss          # Estilos de botones
│   ├── _cards.scss            # Tarjetas
│   ├── _forms.scss            # Formularios
│   └── _tables.scss           # Tablas
└── utilities/                 # ⚡ Clases utilitarias (crear después)
    ├── _spacing.scss          # m-1, p-2, etc.
    ├── _text.scss             # text-center, etc.
    └── _display.scss          # d-flex, d-none, etc.
```

---

## 🚀 Guía de Uso

### 1. Importar en `styles.scss`
```scss
@use './styles/index';
```

### 2. Usar variables en componentes
```scss
@use '../styles/variables/colors' as *;
@use '../styles/variables/spacing' as *;

.mi-componente {
  background-color: $siu-primary;
  padding: $siu-space-3; // 24px
}
```

### 3. Usar mixins de breakpoints
```scss
@use '../styles/mixins/breakpoints.mixin' as bp;

.mi-componente {
  font-size: 14px;
  
  @include bp.media-breakpoint(md) {
    font-size: 16px; // Solo en tablets
  }
  
  @include bp.media-breakpoint(gt-md) {
    font-size: 18px; // Laptops y superiores
  }
}
```

---

## 📱 Breakpoints

Sistema de breakpoints basado en Angular Material:

| Breakpoint | Rango | Dispositivo | Uso |
|------------|-------|-------------|-----|
| `xs` | 0-599px | Móviles pequeños | `@include bp.media-breakpoint(xs)` |
| `sm` | 600-959px | Móviles grandes | `@include bp.media-breakpoint(sm)` |
| `md` | 960-1279px | Tablets | `@include bp.media-breakpoint(md)` |
| `lg` | 1280-1919px | Laptops | `@include bp.media-breakpoint(lg)` |
| `xl` | 1920px+ | Escritorios | `@include bp.media-breakpoint(xl)` |

### Breakpoints especiales:
- `lt-md` (Less Than): Menor a 960px (móviles)
- `gt-sm` (Greater Than): Mayor a 960px (tablets+)

---

## 🎨 Sistema de Colores

Variables definidas en `variables/_colors.scss`:

```scss
// Colores de marca
$siu-primary: #1976d2;
$siu-secondary: #dc004e;

// Colores semánticos
$siu-success: #4caf50;  // ✅ Verde
$siu-error: #f44336;    // ❌ Rojo
$siu-warning: #ff9800;  // ⚠️ Naranja
$siu-info: #2196f3;     // ℹ️ Azul

// Colores de texto
$siu-text-primary: rgba(0, 0, 0, 0.87);
$siu-text-secondary: rgba(0, 0, 0, 0.60);
```

**⚠️ IMPORTANTE**: Ajusta estos colores según tu diseño de Figma.

---

## 📏 Sistema de Espaciado

Basado en múltiplos de 8px (Material Design):

```scss
$siu-space-0: 0;      // 0px
$siu-space-1: 8px;    // 8px
$siu-space-2: 16px;   // 16px
$siu-space-3: 24px;   // 24px ⭐ Más común
$siu-space-4: 32px;   // 32px
$siu-space-5: 40px;   // 40px
$siu-space-6: 48px;   // 48px
$siu-space-8: 64px;   // 64px
```

---

## 💡 Ejemplos

### Ejemplo 1: Contenedor responsivo
```html
<div class="siu-container">
  <h1>Mi página</h1>
  <!-- El contenedor se adapta automáticamente -->
</div>
```

### Ejemplo 2: Sistema de grillas
```html
<div class="siu-grid">
  <!-- 12 columnas en móvil, 6 en tablet, 4 en laptop -->
  <div class="siu-col-12 siu-col-md-6 siu-col-lg-4">Card 1</div>
  <div class="siu-col-12 siu-col-md-6 siu-col-lg-4">Card 2</div>
  <div class="siu-col-12 siu-col-md-6 siu-col-lg-4">Card 3</div>
</div>
```

### Ejemplo 3: Componente responsivo
```scss
// src/app/components/mi-card/mi-card.component.scss
@use '../../../styles/mixins/breakpoints.mixin' as bp;
@use '../../../styles/variables/spacing' as *;
@use '../../../styles/variables/colors' as *;

.card {
  background: $siu-surface;
  padding: $siu-space-2;
  border-radius: 8px;
  
  // En móviles: padding más pequeño
  @include bp.media-breakpoint(xs) {
    padding: $siu-space-1;
  }
  
  // En laptops+: padding más grande
  @include bp.media-breakpoint(gt-md) {
    padding: $siu-space-4;
  }
}
```

---

## 🔄 Próximos Pasos

1. ✅ Ajusta los colores en `variables/_colors.scss` según tu Figma
2. ✅ Ajusta las fuentes en `variables/_typography.scss`
3. ⏳ Crea `base/_reset.scss` y `base/_global.scss`
4. ⏳ Crea componentes según necesites en `components/`
5. ⏳ Crea utilidades en `utilities/` cuando las necesites

---

## 📚 Referencias

- [Angular Material Design](https://material.angular.io/)
- [ITCSS Architecture](https://www.xfive.co/blog/itcss-scalable-maintainable-css-architecture/)
- [8-Point Grid System](https://builttoadapt.io/intro-to-the-8-point-grid-system-d2573cde8632)
