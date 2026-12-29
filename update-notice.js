/* Окно перед обновлением, после которого статистика начнётся заново (поколение данных EPOCH в tools/sw.mjs).
 *
 * Это не код игры: сборка кладёт файл в dist/site/update-notice.js, а service worker новой версии
 * подключает его к странице ПРЕЖНЕЙ версии, которую продолжает отдавать, пока человек не согласится
 * обновиться. Поэтому скрипт ничего не знает о window.Memo новой версии: окно собирает сам, вид берёт
 * у классов окна подтверждения прежней версии (.modal, .btn), язык — у <html lang>, который ставит игра.
 *
 * Окно появляется само один раз на поколение данных: «Не сейчас» запоминает поколение в localStorage
 * (KEY), следующие выпуски того же поколения окно не повторяют. Обновиться
 * потом — «Настройки» → «Проверить версию» → «Перезапустить»: нажатие на «Перезапустить» прежней версии
 * перехватывается и открывает это же окно. «Обновить» просит service worker включить новую версию
 * (сообщение apply-update) и перезагружает страницу; статистику удаляет уже новая версия (js/storage.js).
 */
(function () {
  'use strict';

  var KEY = 'memo.updateNotice.v1'; // поколение данных, от перехода на которое отказались кнопкой «Не сейчас»
  var APPLY_MS = 10000;             // сколько ждать ответа service worker
  var script = document.currentScript;
  var version = (script && script.getAttribute('data-version')) || '';
  var epoch = (script && script.getAttribute('data-epoch')) || '';
  var dialog = null;

  var TEXT = {
    ru: {
      title: 'Доступна версия {v}',
      lead: 'В новой версии баллы считаются по-новому, поэтому статистика прошлых игр будет удалена. Настройки сохранятся.',
      later: 'Можно продолжить играть в текущей версии и обновиться позже: «Настройки» → «Проверить версию».',
      ok: 'Обновить',
      cancel: 'Не сейчас',
      failed: 'Не удалось обновить. Попробуйте ещё раз позже.'
    },
    en: {
      title: 'Version {v} is available',
      lead: 'The new version counts points differently, so the statistics of past games will be deleted. Your settings will stay.',
      later: 'You can keep playing the current version and update later: “Settings” → “Check version”.',
      ok: 'Update',
      cancel: 'Not now',
      failed: 'Could not update. Please try again later.'
    }
  };

  function text() {
    return TEXT[/^ru/i.test(document.documentElement.lang || '') ? 'ru' : 'en'];
  }

  function remember(value) {
    try { window.localStorage.setItem(KEY, value); } catch (e) { /* без хранилища окно просто появится снова */ }
  }

  function declined() {
    try { return window.localStorage.getItem(KEY) === epoch; } catch (e) { return false; }
  }

  function el(tag, className, content) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (content != null) node.textContent = content;
    return node;
  }

  /** Просит service worker включить новую версию; true — включил. */
  function apply() {
    return navigator.serviceWorker.ready.then(function (reg) {
      var worker = navigator.serviceWorker.controller || reg.active;
      return new Promise(function (resolve) {
        if (!worker || !window.MessageChannel) { resolve(false); return; }
        var channel = new MessageChannel();
        var timer = setTimeout(function () { resolve(false); }, APPLY_MS);
        channel.port1.onmessage = function (e) {
          clearTimeout(timer);
          resolve(e.data === 'applied');
        };
        worker.postMessage({ type: 'apply-update' }, [channel.port2]);
      });
    }).catch(function () { return false; });
  }

  function ask() {
    if (dialog && dialog.open) return;
    var tx = text();
    dialog = el('dialog', 'modal');
    dialog.setAttribute('aria-labelledby', 'updateNoticeTitle');
    var panel = dialog.appendChild(el('div', 'modal__panel modal__panel--narrow'));
    var title = panel.appendChild(el('h2', 'modal__title', tx.title.replace('{v}', version)));
    title.id = 'updateNoticeTitle';
    var body = panel.appendChild(el('div', 'modal__text'));
    body.appendChild(el('p', null, tx.lead));
    body.appendChild(el('p', null, tx.later));
    var actions = panel.appendChild(el('div', 'modal__actions'));
    var cancel = actions.appendChild(el('button', 'btn btn--quiet', tx.cancel));
    var ok = actions.appendChild(el('button', 'btn btn--primary', tx.ok));
    cancel.type = 'button';
    ok.type = 'button';

    function close() {
      remember(epoch);
      dialog.close();
    }
    cancel.addEventListener('click', close);
    dialog.addEventListener('cancel', function (e) { e.preventDefault(); close(); }); // Esc — как «Не сейчас»
    dialog.addEventListener('close', function () { dialog.remove(); });
    ok.addEventListener('click', function () {
      ok.disabled = true;
      cancel.disabled = true;
      apply().then(function (done) {
        if (done) { location.reload(); return; }
        ok.disabled = false;
        cancel.disabled = false;
        body.appendChild(el('p', null, tx.failed));
      });
    });
    document.body.appendChild(dialog);
    dialog.showModal();
    ok.focus();
  }

  // Пока окно открыто, горячие клавиши прежней версии молчат (её код об этом окне не знает); Esc, Enter
  // и Tab работают — это действия самого окна, а не обработчики.
  window.addEventListener('keydown', function (e) {
    if (dialog && dialog.open) e.stopImmediatePropagation();
  }, true);

  // «Перезапустить» в настройках прежней версии — сначала это окно.
  document.addEventListener('click', function (e) {
    var target = e.target && e.target.closest ? e.target.closest('#updateRestart') : null;
    if (!target) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    ask();
  }, true);

  if (!('serviceWorker' in navigator) || !epoch || declined()) return;
  if (document.readyState === 'complete') ask();
  else window.addEventListener('load', ask);
})();
