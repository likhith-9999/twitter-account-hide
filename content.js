function hideAccountButton() {
    const accountButton = document.querySelector(
        '[data-testid="SideNav_AccountSwitcher_Button"]'
    );

    if (accountButton) {
        accountButton.style.display = "none";
    }
}

// Initial run
hideAccountButton();

// Twitter/X is a SPA, so watch for page changes
const observer = new MutationObserver(() => {
    hideAccountButton();
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});