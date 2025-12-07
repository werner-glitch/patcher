document.addEventListener('DOMContentLoaded', function() {
  const input = document.getElementById('gitPath');
  const saveBtn = document.getElementById('saveBtn');
  const status = document.getElementById('status');

  // Vorher gespeicherten Wert laden
  chrome.storage.sync.get(['gitPath'], function(result) {
    if (result.gitPath) input.value = result.gitPath;
  });

  saveBtn.addEventListener('click', function() {
    chrome.storage.sync.set({ gitPath: input.value }, function() {
      status.textContent = 'Gespeichert!';
      setTimeout(() => status.textContent = '', 1500);
    });
  });
});
