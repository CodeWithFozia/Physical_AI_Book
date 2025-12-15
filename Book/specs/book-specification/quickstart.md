# Quickstart Guide for Contributors

**Date**: 2025-12-07

This guide provides a quick overview of how to contribute new content to the Physical AI book.

## Prerequisites

-   Node.js and npm/yarn installed.
-   A GitHub account.
-   Familiarity with Markdown and basic Git commands.

## Getting Started

1.  **Fork and Clone the Repository**:
    ```bash
    git clone https://github.com/your-username/physical-ai-book.git
    cd physical-ai-book
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Run the Development Server**:
    ```bash
    npm start
    ```
    This will open the book in your browser at `http://localhost:3000`.

## Adding a New Lesson

1.  **Create a New Markdown File**:
    -   Navigate to the `docs` directory.
    -   Find the appropriate chapter directory (e.g., `chapter1`).
    -   Create a new Markdown file for your lesson (e.g., `lesson4.md`).

2.  **Follow the Lesson Format**:
    -   Use the standard lesson format as defined in the `data-model.md`.
    -   Add a title, learning objectives, main content, a hands-on exercise, and a summary.

3.  **Update the Sidebar**:
    -   Docusaurus generates the sidebar automatically from the file structure. Ensure your new lesson is correctly placed in the chapter directory.

4.  **Submit a Pull Request**:
    -   Commit your changes and push them to your forked repository.
    -   Open a pull request to the main repository for review.
