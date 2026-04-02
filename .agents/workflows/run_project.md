---
description: how to run the portfolio website locally
---

To run this project, you just need to open the `index.html` file in any web browser.

### Option 1: Open from File Explorer
1. Navigate to the project folder: `c:\Users\lenovo\Desktop\my_portfolio`
2. Double-click on `index.html`. It will open in your default browser.

### Option 2: Drag and Drop
1. Open your favorite web browser (Chrome, Firefox, Edge, etc.).
2. Drag the `index.html` file from your folder and drop it into a browser tab.

### Option 3: Using a Local Server (Recommended for development)
If you want to simulate a real web environment (useful if you later add features like `fetch` calls), you can use a simple local server:
- If you have VS Code, use the **Live Server** extension.
- Or, if you have Python installed, run this in your terminal:
  ```powershell
  python -m http.server
  ```
  Then visit `http://localhost:8000` in your browser.
