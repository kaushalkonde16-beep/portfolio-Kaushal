
const username = "kaushalkonde16-beep";

fetch(`https://api.github.com/users/${username}/repos?sort=updated`)
.then(response => {
    if (!response.ok) {
        throw new Error("Unable to load repositories");
    }
    return response.json();
})
.then(repos => {
    const container = document.getElementById("project-list");

    const projects = repos.filter(repo => !repo.fork);

    if (projects.length === 0) {
        container.innerHTML = "<p>No public projects found.</p>";
        return;
    }

    container.innerHTML = projects.slice(0, 9).map(repo => `
        <div class="card">
            <h3>${repo.name}</h3>
            <p>${repo.description || "GitHub project"}</p>
            <p>Language: ${repo.language || "Not specified"}</p>
            <a href="${repo.html_url}" target="_blank">
                View Project ↗
            </a>
        </div>
    `).join("");
})
.catch(error => {
    document.getElementById("project-list").innerHTML =
        "<p>Projects could not load. Please try again later.</p>";
});
