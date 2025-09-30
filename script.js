// // script.js

// document.addEventListener("DOMContentLoaded", () => {
//   const demoAccounts = document.querySelectorAll(".demo-account");
//   const emailInput = document.getElementById("email");
//   const passwordInput = document.getElementById("password");
//   const form = document.querySelector(".auth-form");

//   // Store demo account credentials
//   const demoCredentials = {
//     tenant: {
//       email: "tenant@demo.com",
//       password: "tenant123",
//       redirect: "tenantDash.html"
//     },
//     homeowner: {
//       email: "homeowner@demo.com",
//       password: "homeowner123",
//       redirect: "homeOwner.html"
//     },
//     agent: {
//       email: "agent@demo.com",
//       password: "agent123",
//       redirect: "agent.html"
//     }
//   };

//   let selectedAccount = null;

//   // Handle demo account selection
//   demoAccounts.forEach(account => {
//     account.addEventListener("click", () => {
//       const accountType = account.getAttribute("data-account");

//       if (demoCredentials[accountType]) {
//         emailInput.value = demoCredentials[accountType].email;
//         passwordInput.value = demoCredentials[accountType].password;
//         selectedAccount = accountType;

//         alert(`${accountType.charAt(0).toUpperCase() + accountType.slice(1)} account selected!`);
//       }
//     });
//   });

//   // Handle form submission
//   form.addEventListener("submit", (e) => {
//     e.preventDefault();

//     if (selectedAccount && demoCredentials[selectedAccount]) {
//       window.location.href = demoCredentials[selectedAccount].redirect;
//     } else {
//       alert("Please select a demo account or log in with your own credentials.");
//     }
//   });
// });


// script.js

document.addEventListener("DOMContentLoaded", () => {
  const demoAccounts = document.querySelectorAll(".demo-account");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const form = document.querySelector(".auth-form");

  // Demo account credentials
  const demoCredentials = {
    tenant: {
      email: "tenant@demo.com",
      password: "tenant123",
      redirect: "tenantDash.html"
    },
    homeowner: {
      email: "homeowner@demo.com",
      password: "homeowner123",
      redirect: "homeOwner.html"
    },
    agent: {
      email: "agent@demo.com",
      password: "agent123",
      redirect: "agent.html"
    }
  };

  let selectedAccount = null;

  demoAccounts.forEach(account => {
    account.setAttribute("role", "button");     // Accessibility
    account.setAttribute("tabindex", "0");      // Make it focusable

    // Add button-like styles with JS
    account.style.cursor = "pointer";
    account.style.border = "2px solid #007bff";
    account.style.borderRadius = "8px";
    account.style.padding = "12px";
    account.style.marginBottom = "10px";
    account.style.transition = "all 0.2s ease";

    // Hover / focus effects
    account.addEventListener("mouseenter", () => {
      account.style.background = "rgb(57, 57, 106)";
      account.style.color = "#fff";
      account.style.transform = "translateY(-2px)";
    });
    account.addEventListener("mouseleave", () => {
      account.style.background = "#f9f9f9";
      account.style.color = "#000";
      account.style.transform = "none";
    });

    // Click to auto-fill
    account.addEventListener("click", () => {
      const accountType = account.getAttribute("data-account");

      if (demoCredentials[accountType]) {
        emailInput.value = demoCredentials[accountType].email;
        passwordInput.value = demoCredentials[accountType].password;
        selectedAccount = accountType;

        alert(`${accountType.charAt(0).toUpperCase() + accountType.slice(1)} account selected!`);
      }
    });

    // Enter key behaves like a button click
    account.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        account.click();
      }
    });
  });

  // Handle form submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (selectedAccount && demoCredentials[selectedAccount]) {
      window.location.href = demoCredentials[selectedAccount].redirect;
    } else {
      alert("Please select a demo account or log in with your own credentials.");
    }
  });
});