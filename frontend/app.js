//JWT received after successful login
let token = null;

document.getElementById("tickets").replaceChildren();

document.getElementById("loginForm")
  //runs when login form submits
  .addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    token = null;

    try {
      //sends login details to the backend
      const response = await fetch("/api/v1/users/login", {
        method: "POST",
        headers: {
          //tells the server that JSON data is being sent
          "Content-Type": "application/json",
        },
        //converts the login details into JSON
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      //if login fails or no token was return is checked
      if (!response.ok || !data.token) {
        message.textContent = data.message || "Login failed";
        return;
      }

      //stores the JWT for protected requests
      token = data.token;
      message.textContent = "Logged in successfully";
    } catch (error) {
      message.textContent = "Could not contact the server";
    }
  });

//logout
document.getElementById("logoutButton").addEventListener("click", () => {
  //clears the stored token
  token = null;
  //removes displayed tickets
  document.getElementById("tickets").replaceChildren();
  document.getElementById("loginForm").reset();
  document.getElementById("loginMessage").textContent =
    "Logged out successfully";
});

//loads tickets when button is pressed
const button = document.getElementById("loadTickets");
const container = document.getElementById("tickets");

button.addEventListener("click", loadTickets);
async function loadTickets() {
  container.textContent = "Loading tickets...";
  try {
    const response = await fetch("/api/v1/tickets/getTickets", {
      headers: {
        //sends the JWT for auth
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
      //get the category name of the ticket

      const category = ticket.category?.name ?? "Unknown category";
      item.textContent = `${ticket.title} - ${ticket.description} - Category: ${category} - Priority: ${ticket.priority} - Status: ${ticket.status}`;

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";

      deleteButton.addEventListener("click", async () => {
        console.log("Delete clicked:", ticket._id);

        // sends a DELETE ticket using id with fetch()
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

      const editButton = document.createElement("button");
      editButton.textContent = "Edit";

      editButton.addEventListener("click", async () => {
        console.log("Edit clicked:", ticket._id);

        //prompt the user to add updated data to description
        const newDescription = prompt(
          "Enter the new description:",
          ticket.description,
        );

        //stops the update if cancelled or left empty
        if (newDescription === null || !newDescription.trim()) {
          return;
        }

        //asks user for updated status
        const newStatus = prompt("Enter the new status:", ticket.status);

        if (newStatus === null || !newStatus.trim()) {
          return;
        }

        //sends a PATCH request to update the ticket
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
      //adds the button to the ticket
      item.appendChild(editButton);

      item.appendChild(deleteButton);

      //adds the ticket to the page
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
    //retrieve all categories from the express API
    const response = await fetch("/api/v1/categories/getCategories");

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    //convert the JSON response into a JavaScript array
    const categories = await response.json();

    //find the dropdown in the HTML form
    const select = document.getElementById("category");

    //add each category to the dropdown
    categories.forEach((category) => {
      const option = document.createElement("option");

      //store the category MongoDB ID
      option.value = category._id;

      //display the category name
      option.textContent = category.name;

      //add the option to the dropdown
      select.appendChild(option);
    });
  } catch (error) {
    console.error("Could not load categories:", error);
  }
}

//run the function when the page loads
loadCategoryOptions();
//form
const form = document.querySelector("#ticketForm");
const message = document.querySelector("#message");

form.addEventListener("submit", async (event) => {
  //prevent the page from reloading
  event.preventDefault();

  //get the values entered into the form
  const title = document.querySelector("#title").value;
  const description = document.querySelector("#description").value;
  const category = document.querySelector("#category").value;
  const priority = document.querySelector("#priority").value;
  const status = document.querySelector("#status").value;

  //create a JavaScript object containing the form data
  const ticket = {
    title: title,
    description: description,
    category: category,
    priority: priority,
    status: status,
  };

  try {
    //send the data to the Express API
    const response = await fetch("/api/v1/tickets/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(ticket),
    });

    //check if the request was successful
    if (!response.ok) {
      throw new Error("Failed to create ticket");
    }

    //read the response from the server
    const result = await response.json();

    //display success message
    message.textContent = "Ticket created successfully!";

    //clear the form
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
