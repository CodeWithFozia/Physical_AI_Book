# Data Model: Physical AI Book Content Structure

**Date**: 2025-12-07

This document defines the structure of the content for the Physical AI book.

## Content Entities

### Book

-   **Description**: The top-level entity representing the entire book.
-   **Attributes**:
    -   `title`: The title of the book (e.g., "Physical AI: A Hands-On Guide").
    -   `tagline`: A short description of the book.
-   **Relationships**:
    -   Has many `Chapters`.

### Chapter

-   **Description**: A collection of related lessons, forming a logical section of the book.
-   **Attributes**:
    -   `title`: The title of the chapter (e.g., "Introduction to Physical AI").
    -   `description`: A brief overview of the chapter's content.
    -   `order`: The numerical order of the chapter in the book.
-   **Relationships**:
    -   Belongs to a `Book`.
    -   Has many `Lessons`.

### Lesson

-   **Description**: A single, focused educational unit within a chapter.
-   **Attributes**:
    -   `title`: The title of the lesson (e.g., "What is Physical AI?").
    -   `order`: The numerical order of the lesson within the chapter.
    -   `content`: The body of the lesson, in Markdown format.
-   **Relationships**:
    -   Belongs to a `Chapter`.

## Content Format (Lesson)

Each lesson will be a Markdown file with the following structure:

```markdown
---
title: "Lesson Title"
---

## Learning Objectives

-   Objective 1
-   Objective 2

## Main Content

... text, images, and code snippets ...

## Hands-on Exercise

... step-by-step instructions ...

## Summary

-   Key takeaway 1
-   Key takeaway 2
```
