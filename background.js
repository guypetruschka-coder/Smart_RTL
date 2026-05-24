chrome.commands.onCommand.addListener(async (command) => {
  if (command === "toggle-rtl") {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    // Ensure we have a valid tab to execute the script in
    if (tab && tab.id) {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
          // Select all input fields, textareas, and contenteditable elements
          const elements = document.querySelectorAll(
            'input, textarea, [contenteditable]:not([contenteditable="false"])'
          );
          
          elements.forEach(el => {
            // Determine current direction (fallback to computed style if attribute is missing)
            const currentDir = el.getAttribute('dir') || window.getComputedStyle(el).direction;
            const targetDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
            
            // Enforce direction and text-align using !important
            el.setAttribute('dir', targetDir);
            el.style.setProperty('direction', targetDir, 'important');
            el.style.setProperty('text-align', targetDir === 'rtl' ? 'right' : 'left', 'important');
          });
        }
      });
    }
  }
});
