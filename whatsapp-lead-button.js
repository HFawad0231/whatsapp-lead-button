/*!
 * WhatsApp Lead Button
 * Zero-dependency, embeddable floating WhatsApp CTA widget.
 * https://github.com/HFawad0231/whatsapp-lead-button
 * MIT License
 */
(function (window, document) {
  'use strict';

  var DEFAULTS = {
    phone: '',
    message: 'Hi! I have a question.',
    position: 'bottom-right', // bottom-right | bottom-left
    color: '#25D366',
    pulse: true,
    label: '',
    size: 60, // px
    offsetX: 20, // px
    offsetY: 20, // px
    zIndex: 999999
  };

  var STYLE_ID = 'wlb-styles';
  var injectedStyles = false;

  function injectStyles() {
    if (injectedStyles || document.getElementById(STYLE_ID)) return;
    injectedStyles = true;
    var css = [
      '.wlb-container{position:fixed;display:flex;align-items:center;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;}',
      '.wlb-container.wlb-bottom-right{flex-direction:row-reverse;}',
      '.wlb-container.wlb-bottom-left{flex-direction:row;}',
      '.wlb-btn{display:flex;align-items:center;justify-content:center;border-radius:50%;box-shadow:0 4px 12px rgba(0,0,0,.25);cursor:pointer;text-decoration:none;transition:transform .2s ease,box-shadow .2s ease;}',
      '.wlb-btn:hover{transform:scale(1.08);box-shadow:0 6px 16px rgba(0,0,0,.3);}',
      '.wlb-btn svg{width:55%;height:55%;fill:#fff;}',
      '.wlb-pulse{position:absolute;border-radius:50%;z-index:-1;opacity:.6;animation:wlb-pulse-anim 2s infinite;}',
      '@keyframes wlb-pulse-anim{0%{transform:scale(1);opacity:.6;}70%{transform:scale(1.6);opacity:0;}100%{transform:scale(1.6);opacity:0;}}',
      '.wlb-label{background:#fff;color:#222;padding:8px 14px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,.15);font-size:14px;white-space:nowrap;margin:0 10px;text-decoration:none;}',
      '@media (max-width:480px){.wlb-label{display:none;}}'
    ].join('');
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.appendChild(document.createTextNode(css));
    document.head.appendChild(style);
  }

  function sanitizePhone(phone) {
    return String(phone || '').replace(/[^\d]/g, '');
  }

  function buildLink(phone, message) {
    var p = sanitizePhone(phone);
    var m = encodeURIComponent(message || '');
    return 'https://wa.me/' + p + (m ? '?text=' + m : '');
  }

  function whatsappIconSvg() {
    return '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M16.04 2.667C8.66 2.667 2.67 8.654 2.67 16.03c0 2.69.78 5.198 2.13 7.302L2.667 29.333l6.184-1.99a13.31 13.31 0 0 0 7.19 2.09c7.38 0 13.37-5.987 13.37-13.363S23.42 2.667 16.04 2.667zm0 24.4c-2.33 0-4.5-.69-6.32-1.88l-.45-.29-3.66 1.18 1.2-3.56-.3-.46a10.94 10.94 0 0 1-1.74-5.94c0-6.07 4.94-11.01 11.27-11.01 6.02 0 10.93 4.91 10.93 10.97 0 6.06-4.91 10.99-10.93 10.99zm6-8.2c-.33-.17-1.95-.96-2.25-1.07-.3-.11-.52-.17-.74.17-.22.33-.85 1.07-1.04 1.29-.19.22-.38.24-.7.08-.33-.17-1.38-.51-2.62-1.62-.97-.86-1.62-1.93-1.81-2.26-.19-.33-.02-.5.15-.67.16-.16.36-.41.54-.62.18-.2.24-.33.36-.55.12-.22.06-.41-.03-.58-.09-.17-.78-1.88-1.07-2.58-.28-.68-.57-.59-.78-.6-.2-.01-.43-.01-.66-.01-.22 0-.59.08-.9.41-.31.33-1.19 1.16-1.19 2.83 0 1.67 1.22 3.28 1.39 3.51.17.22 2.3 3.52 5.58 4.79 3.27 1.27 3.27.85 3.86.79.59-.06 1.95-.79 2.22-1.56.28-.77.28-1.43.2-1.56-.08-.13-.3-.21-.63-.38z"/></svg>';
  }

  function createButton(config) {
    injectStyles();

    var container = document.createElement('div');
    container.className = 'wlb-container wlb-' + config.position;
    container.style.zIndex = config.zIndex;

    if (config.position === 'bottom-left') {
      container.style.left = config.offsetX + 'px';
      container.style.bottom = config.offsetY + 'px';
    } else {
      container.style.right = config.offsetX + 'px';
      container.style.bottom = config.offsetY + 'px';
    }

    var link = buildLink(config.phone, config.message);

    var anchor = document.createElement('a');
    anchor.className = 'wlb-btn';
    anchor.href = link;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.setAttribute('aria-label', 'Chat on WhatsApp');
    anchor.style.width = config.size + 'px';
    anchor.style.height = config.size + 'px';
    anchor.style.background = config.color;
    anchor.style.position = 'relative';
    anchor.innerHTML = whatsappIconSvg();

    if (config.pulse) {
      var pulse = document.createElement('span');
      pulse.className = 'wlb-pulse';
      pulse.style.width = config.size + 'px';
      pulse.style.height = config.size + 'px';
      pulse.style.background = config.color;
      anchor.appendChild(pulse);
    }

    container.appendChild(anchor);

    if (config.label) {
      var label = document.createElement('a');
      label.className = 'wlb-label';
      label.href = link;
      label.target = '_blank';
      label.rel = 'noopener noreferrer';
      label.textContent = config.label;
      container.appendChild(label);
    }

    document.body.appendChild(container);
    return container;
  }

  function init(userConfig) {
    var config = {};
    for (var key in DEFAULTS) {
      config[key] = DEFAULTS[key];
    }
    if (userConfig) {
      for (var k in userConfig) {
        if (userConfig[k] !== undefined && userConfig[k] !== null && userConfig[k] !== '') {
          config[k] = userConfig[k];
        }
      }
    }

    if (!config.phone) {
      console.warn('[WhatsAppLeadButton] No phone number provided. Button not rendered.');
      return null;
    }

    function render() {
      return createButton(config);
    }

    if (document.body) {
      return render();
    } else {
      document.addEventListener('DOMContentLoaded', render);
      return null;
    }
  }

  function autoInitFromScriptTag() {
    var scripts = document.querySelectorAll('script[data-phone]');
    var script = scripts[scripts.length - 1];
    if (!script) return;

    var ds = script.dataset;
    init({
      phone: ds.phone,
      message: ds.message,
      position: ds.position,
      color: ds.color,
      pulse: ds.pulse === undefined ? undefined : ds.pulse !== 'false',
      label: ds.label,
      size: ds.size ? parseInt(ds.size, 10) : undefined,
      offsetX: ds.offsetX ? parseInt(ds.offsetX, 10) : undefined,
      offsetY: ds.offsetY ? parseInt(ds.offsetY, 10) : undefined,
      zIndex: ds.zIndex ? parseInt(ds.zIndex, 10) : undefined
    });
  }

  window.WhatsAppLeadButton = {
    init: init,
    DEFAULTS: DEFAULTS
  };

  if (document.currentScript && document.currentScript.dataset && document.currentScript.dataset.phone) {
    autoInitFromScriptTag();
  } else {
    document.addEventListener('DOMContentLoaded', autoInitFromScriptTag);
  }
})(window, document);
