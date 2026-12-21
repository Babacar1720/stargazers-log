const repositoryList = document.querySelector("#repository-list");

function renderRepositories(repositories) {
  repositoryList.replaceChildren();

  if (!repositories.length) {
    const message = document.createElement("li");
    message.className = "status-message";
    message.textContent = "No starred repositories yet.";
    repositoryList.append(message);
    return;
  }

  repositories.forEach((repository) => {
    const item = document.createElement("li");
    item.className = "repository-card";

    const heading = document.createElement("h3");
    const link = document.createElement("a");
    link.href = repository.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repository.repository;
    heading.append(link);

    const description = document.createElement("p");
    description.textContent = repository.description;

    const meta = document.createElement("div");
    meta.className = "repository-meta";

    const language = document.createElement("span");
    language.textContent = repository.language;
    meta.append(language);

    const starredAt = document.createElement("time");
    starredAt.dateTime = repository.starredAt;
    starredAt.textContent = `Starred ${new Date(`${repository.starredAt}T00:00:00`).toLocaleDateString()}`;
    meta.append(starredAt);

    item.append(heading, description, meta);
    repositoryList.append(item);
  });
}

fetch("./events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Could not load repositories (${response.status}).`);
    }
    return response.json();
  })
  .then(renderRepositories)
  .catch((error) => {
    console.error(error);
    repositoryList.replaceChildren();
    const message = document.createElement("li");
    message.className = "status-message";
    message.textContent = "Repositories couldn't be loaded. Please try again later.";
    repositoryList.append(message);
  });
