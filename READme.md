# Module 415 | Mod 9 | Lab 9.1: Component Creation & Props

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Questions](#questions)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)


## Overview

In this lab, you will create a set of reusable UI components for your company’s internal component library. You will practice creating TypeScript React components with proper prop typing, component composition, and prop handling. This lab focuses on component creation, TypeScript interfaces, prop handling, and component composition using React and TypeScript.

~ Workplace Context ~
- Imagine you are a frontend developer tasked with building a component library for your company’s internal applications. Your team needs a set of reusable, type-safe components that can be easily configured for different use cases. These components will be used across multiple applications, so they need to be well-documented, properly typed, and flexible enough to handle various scenarios.

This lab will help you practice building the foundational components that will be used throughout your company’s applications.

### The challenge

- Create reusable React components with TypeScript interfaces for props.
- Implement proper prop handling and validation.
- Use component composition effectively.
- Apply TypeScript best practices for component development.
- Document components with clear prop interfaces.

### Screenshot

### Links

- Assignment URL: https://ps-lms.vercel.app/curriculum/se/415/lab-1
- GitHub URL: https://github.com/agross705/Lab-9.1

## My process

- Implementation
- Testing
- Composition

### Built with

- React
- TypeScript

### Questions

1. How did you handle optional props in your components?
- Optional props in the components were handled by marking them with a ? in the TypeScript interfaces. This allowed components to remain flexible while stille providing type checking.

2. What considerations did you make when designing the component interfaces?
- I focused on clarity, reusibility, and flexibility. Props were kept minimal and descriptive, interfaces structured to support multiple use cases without becoming overly complex.

3. How did you ensure type safety across your components?
- By defining clear TypeScript types and interfaces for every component and its props.

4. What challenges did you face when implementing component composition?
- Balancing flexibility with simplicity-- passing props and children between composed components somtimes made the types more complex. This was resolved by carefully structuing prop interfaces and using shared types where possible so composed components could work together without losing type safety or readability.

### What I learned

I learned how to build reusable, well-typed components for a shared library by handling optional props, creating clear TypeScript interfaces, and using type safety to catch errors early. I gained experience with component composition and how to structure props so components remain flexible without becoming overlu complex.

### Continued development

- Add CSS styling

### Useful resources

- MDN | https://developer.mozilla.org/en-US/

## Author

- GitHub | agross705 | https://github.com/agross705

## Acknowledgments

Quinn Shannon
