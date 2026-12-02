// JWT received after successful login
let token = null;
document.getElementById("tickets").replaceChildren();

document
  .getElementById("loginForm")
  .addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    token = null;

    try {
      const response = await fetch("/api/v1/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok || !data.token) {
        message.textContent = data.message || "Login failed";
        return;
      }

      token = data.token;
      message.textContent = "Logged in successfully";
    } catch (error) {
      message.textContent = "Could not contact the server";
    }
  });

//logout
document.getElementById("logoutButton").addEventListener("click", () => {
  token = null;
  document.getElementById("tickets").replaceChildren();
  document.getElementById("loginForm").reset();
  document.getElementById("loginMessage").textContent = "Logged out successfully";
});

const button = document.getElementById("loadTickets");
const container = document.getElementById("tickets");

button.addEventListener("click", loadTickets);
async function loadTickets() {
  container.textContent = "Loading tickets...";
  try {
    const response = await fetch("/api/v1/tickets/getTickets", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const tickets = await response.json();
    container.replaceChildren();
    if (tickets.length === 0) {
      container.textContent = "No tickets found.";
      return;
    }
    tickets.forEach((ticket) => {
      const item = document.createElement("p");
      // get the category name of the ticket
      const category = ticket.category?.name ?? "Unknown category";
      item.textContent = `${ticket.title} - ${ticket.description} - Category: ${category} - Priority: ${ticket.priority} - Status: ${ticket.status}`;

      // add the delete button
      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";
      // Add the click event
      deleteButton.addEventListener("click", async () => {
        console.log("Delete clicked:", ticket._id);

        const response = await fetch(`/api/v1/tickets/delete/${ticket._id}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          await loadTickets();
        } else {
          alert("Delete failed");
        }
      });
      //add edit button
      const editButton = document.createElement("button");
      editButton.textContent = "Edit";
      //add the click event for edit button
      editButton.addEventListener("click", async () => {
        console.log("Edit clicked:", ticket._id);

        //add updated data to description - need to prompt the user

        const newDescription = prompt(
          "Enter the new description:",
          ticket.description,
        );

        if (newDescription === null || !newDescription.trim()) {
          return;
        }

        const newStatus = prompt(
          "Enter the new status:",
          ticket.status,
        );

        if (newStatus === null || !newStatus.trim()) {
          return;
        }

        const response = await fetch(`/api/v1/tickets/update/${ticket._id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            description: newDescription,
            status: newStatus,
          }),
        });

        if (response.ok) {
          await loadTickets();
        } else {
          alert("Edit failed");
        }
      });
      item.appendChild(editButton);

      item.appendChild(deleteButton);

      container.appendChild(item);
    });
  } catch (error) {
    container.textContent = "Could not load tickets.";
    console.error(error);
  }
}

//categories

async function loadCategoryOptions() {
  try {
    // Retrieve all categories from the Express API
    const response = await fetch("/api/v1/categories/getCategories");

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    // Convert the JSON response into a JavaScript array
    const categories = await response.json();

    // Find the dropdown in the HTML form
    const select = document.getElementById("category");

    // Add each category to the dropdown
    categories.forEach((category) => {
      const option = document.createElement("option");

      // Store the category MongoDB ID
      option.value = category._id;

      // Display the category name
      option.textContent = category.name;

      // Add the option to the dropdown
      select.appendChild(option);
    });
  } catch (error) {
    console.error("Could not load categories:", error);
  }
}

// Run the function when the page loads
loadCategoryOptions();
//form
const form = document.querySelector("#ticketForm");
const message = document.querySelector("#message");

form.addEventListener("submit", async (event) => {
  // Prevent the page from reloading
  event.preventDefault();

  // Get the values entered into the form
  const title = document.querySelector("#title").value;
  const description = document.querySelector("#description").value;
  const category = document.querySelector("#category").value;
  const priority = document.querySelector("#priority").value;
  const status = document.querySelector("#status").value;

  // Create a JavaScript object containing the form data
  const ticket = {
    title: title,
    description: description,
    category: category,
    priority: priority,
    status: status,
  };

  try {
    // Send the data to the Express API
    const response = await fetch("/api/v1/tickets/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(ticket),
    });

    // Check if the request was successful
    if (!response.ok) {
      throw new Error("Failed to create ticket");
    }

    // Read the response from the server
    const result = await response.json();

    // Display success message
    message.textContent = "Ticket created successfully!";

    // Clear the form
    form.reset();
  } catch (error) {
    message.textContent = error.message;
  }
});

//register

document
  .getElementById("registerForm")
  .addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("registerUsername").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;
    const message = document.getElementById("registerMessage");

    try {
      const response = await fetch("/api/v1/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        message.textContent = data.message || "Registration failed";
        return;
      }

      message.textContent = "Registered successfully";
    } catch (error) {
      message.textContent = "Could not contact the server";
    }
  });