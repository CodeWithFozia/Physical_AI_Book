# Research: Docusaurus for Physical AI Book

**Date**: 2025-12-07

## Decision: Use Docusaurus for the Book Website

-   **Decision**: Docusaurus is the chosen framework for building the book's website.
-   **Rationale**: Docusaurus is well-suited for documentation-heavy sites. It provides a solid foundation with features like versioning, search, and theming. It is also aligned with the project's constitution.
-   **Alternatives considered**:
    -   **GitBook**: A popular platform for online books, but Docusaurus offers more flexibility and customization.
    -   **Custom static site generator**: Would provide maximum flexibility but require significantly more development effort.

## Best Practices for Docusaurus

-   **Content Organization**: Use a clear directory structure for chapters and lessons.
-   **Sidebar Generation**: Utilize Docusaurus's automatic sidebar generation from the directory structure.
-   **MDX for Interactivity**: Leverage MDX to include custom React components within Markdown for interactive examples.
-   **Theming**: Create a custom theme to match the book's branding and improve the reader experience.
