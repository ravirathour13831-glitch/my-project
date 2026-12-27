
const form = document.getElementById("todoForm");

const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const result = document.getElementById("result");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const title = titleInput.value;
    const description = descriptionInput.value;

    try {

        const response = await fetch("/todos", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title,
                description
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        result.innerHTML = `
            <h3>${data.message}</h3>
            <p>Title: ${data.todo.title}</p>
            <p>Description: ${data.todo.description}</p>
        `;

        form.reset();

    } catch (error) {

        result.innerHTML = `<p>${error.message}</p>`;

    }

});
