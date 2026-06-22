# WhatsApp Lead Button

A zero-dependency, embeddable, configurable WhatsApp floating CTA button widget. Vanilla JavaScript, no build step, no framework — drop it into any site with a single `<script>` tag and start converting visitors into WhatsApp leads.

This widget mirrors the floating WhatsApp CTA pattern used across [Alnoor Escapes](https://alnoorescapes.com), Peaks of Pakistan, and FastFlashFiber — packaged here as a clean, reusable, open-source component for any hospitality, tourism, or service business.

## Features

- Zero dependencies, no build step — just a `<script>` tag
- Two integration modes: declarative (`data-*` attributes) or programmatic (`WhatsAppLeadButton.init({...})`)
- Configurable phone number, prefilled message, position, color, size, offsets
- Optional label text next to the button
- Optional pulse animation to draw attention
- Responsive — label auto-hides on small screens
- Single `.js` file, framework-agnostic, works on any static or dynamic site

## Setup

No installation required. Copy `whatsapp-lead-button.js` into your project, or reference it directly.

## Usage

### Option 1 — Script tag only (declarative)

```html
<script src="whatsapp-lead-button.js"
  data-phone="923001234567"
  data-message="Hi! I'm interested in your services."
  data-position="bottom-right"
  data-color="#25D366"
  data-label="Chat with us"
  data-size="60"
  data-pulse="true">
</script>
```

### Option 2 — Programmatic init

```html
<script src="whatsapp-lead-button.js"></script>
<script>
  WhatsAppLeadButton.init({
    phone: "923001234567",
    message: "Hi! I'm interested in your services.",
    position: "bottom-right", // or "bottom-left"
    color: "#25D366",
    label: "Chat with us",
    size: 60,
    offsetX: 20,
    offsetY: 20,
    pulse: true
  });
</script>
```

### Configuration options

| Option     | Type    | Default                          | Description                              |
|------------|---------|-----------------------------------|-------------------------------------------|
| `phone`    | string  | `""` (required)                  | Phone number with country code, no `+`    |
| `message`  | string  | `"Hi! I have a question."`        | Prefilled WhatsApp message                |
| `position` | string  | `"bottom-right"`                 | `"bottom-right"` or `"bottom-left"`       |
| `color`    | string  | `"#25D366"`                      | Button background color                  |
| `pulse`    | boolean | `true`                            | Enable/disable pulse animation            |
| `label`    | string  | `""`                              | Optional text label beside the button     |
| `size`     | number  | `60`                              | Button diameter in pixels                 |
| `offsetX`  | number  | `20`                              | Horizontal offset from screen edge (px)   |
| `offsetY`  | number  | `20`                              | Vertical offset from screen edge (px)     |
| `zIndex`   | number  | `999999`                         | CSS z-index of the widget                 |

## Live demo

Open `index.html` in a browser for an interactive configurator that generates the embed code live as you adjust settings.

## Screenshots

> _Add a screenshot of the floating button and the live demo configurator here._

`docs/screenshot-demo.png`
`docs/screenshot-button.png`

## License

MIT — see [LICENSE](LICENSE).
