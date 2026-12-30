# Integrative Weather Lab

**Student Name:** [Your Name]  
**Section:** [Your Section]

This project is a simple weather dashboard that retrieves current weather information from the Open-Meteo REST API and displays the temperature and wind speed for a selected city.

## API Endpoint

`https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true`

## Post-Lab Analysis

### 1. Control Flow Analysis
The browser's `fetch()` function is a Web API because it provides a built-in interface for making HTTP requests, and the developer controls when to call it. The Open-Meteo service exposes a REST API that the client calls to request weather data. CSS is a styling language, not a library or framework by itself; the browser applies its styling rules when rendering the page. No external CSS library or framework is used in this project.

### 2. Statelessness in REST
The Open-Meteo GET request is stateless because each request is handled independently and the server does not need to remember the client's previous requests. The client must include the information needed for that request, such as the latitude and longitude query parameters, in every request so the server can identify the requested location and return its weather data.

### 3. Version Control Hygiene
Using a separate feature branch keeps unfinished changes away from the main branch. A Pull Request allows the changes to be reviewed before they are merged, making it easier to identify errors, discuss updates, and reduce the risk of disrupting the working version of the project when multiple developers are collaborating.
