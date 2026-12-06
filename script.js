fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Failed to load repositories: ${response.status}`);
    }

    return response.json();
  })
  .then((events) => {
    const list = document.querySelector("#starred");
    const status = document.querySelector("#status");

    if (!Array.isArray(events)) {
      throw new TypeError("Repository data must be an array.");
    }

    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });

    status.textContent = `Loaded ${events.length} starred repositories.`;
  })
  .catch((error) => {
    console.error("Could not load starred repositories.", error);
    document.querySelector("#status").textContent =
      "Unable to load starred repositories. Please try again later.";
  });
