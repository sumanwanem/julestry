import subprocess
import time
from playwright.sync_api import sync_playwright

def run_verification():
    server_process = None
    try:
        # Start the React development server
        server_process = subprocess.Popen(
            ["npm", "start"],
            cwd="fitness-dashboard",
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True
        )

        # Wait for the server to start
        time.sleep(30) # Give it more time to start up

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page()

            # Navigate to the app
            page.goto("http://localhost:3000")

            # Wait for the main heading to be visible
            page.wait_for_selector("h1", timeout=10000)

            # Take a screenshot
            page.screenshot(path="jules-scratch/verification/dashboard.png")

            browser.close()

    finally:
        if server_process:
            server_process.kill()

if __name__ == "__main__":
    run_verification()
