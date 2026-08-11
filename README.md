# Frontend Mentor - Time tracking dashboard solution

This is a solution to the [Time tracking dashboard challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/time-tracking-dashboard-UIQ7167Jw).
## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)



## Overview

### The challenge

The challenge is to build a dashboard that displays a user's activity across different activities, collecting data from a JSON file using the FETCH API.
### Screenshot

![Captura de la aplicación](/images/screenshots/desktop-version.png)



## My process
I started the project with the HTML structure. Then I began styling it with a mobile-first approach, and handling the rest of the design with media queries.
Finally, in JavaScript, I started using `fetch` to request the data. Then I used a function to iterate through the array of objects so that I could insert the data I had collected from the `json` object into each card. Finally, I used buttons to call the function so that each time the button was pressed, the data would change depending on the selected data.
### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- JS vanilla 



### What I learned

- I've learned how to use fetch to request data from a JSON file.
```js
fetch('/data.json').then((response) => {  
  if(!response.ok) return console.log('Oops! Something went wrong.');
  return response.json();
})

.then((data) => {
 
});
```
- I have learned how to use the foreach loop to iterate through arrays of objects

```js
array.forEach((e) => {
  
    })
```

- I have learned how to use the data- tag in HTML.

- I've also learned how to insert HTML code from.

### Continued development

- Implement smoother transition animations between state changes

- Add dark/light theme functionality

- Optimize for screen readers (accessibility)

- Use a build tool (Vite, Webpack) for professional asset management



### Useful resources

- [MDN Web Docs - fetch()](https://developer.mozilla.org/es/docs/Web/API/Fetch_API) - To read about how to retrieve JSON from the server

- [CSS-Tricks - Attribute Selectors](https://css-tricks.com/css-attribute-selectors/) - Improved my understanding of `[data-...]`

- [Frontend Mentor Learning Path](https://www.frontendmentor.io/learning-paths) - Prepared me to work with dynamic data


### AI Collaboration

- debugging: When the JSON doesn't update correctly, it helped me identify typos

- Data structure: He explained to me how to navigate nested objects like `activity.timeframes[timeframe].current`

- CSS Organization: It suggested I use `data-*` attributes to semantically identify elements


## Author

frontendmentor user: sidi1999
github user: sidi1999


**Note: Delete this note and add/remove/edit lines above based on what links you'd like to share.**




