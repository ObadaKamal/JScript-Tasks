 async function getUsers() {
     
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      const users = await response.json();

      const form = document.querySelector(".users");
      const usersContainer = document.querySelector(".user");

      
      form.addEventListener("submit", function (e) {
        e.preventDefault();

        const usernameInput = e.target.elements[0].value.trim().toLowerCase();
        const emailInput = e.target.elements[1].value.trim().toLowerCase();

        
        const filteredUsers = users.filter(user => 
          user.username.toLowerCase() === usernameInput &&
          user.email.toLowerCase() === emailInput
        );

        
        if (filteredUsers.length === 0) {
          usersContainer.innerHTML = `<p style="color:red;">⚠️ لا يوجد مستخدم بهذه البيانات</p>`;
          return;
        }

       
        const result = filteredUsers.map(ele => `
          <div class="user-card">
            <h2>${ele.username}</h2>
            <p>${ele.email}</p>
            <input type="button" value="Show Details" class="show-details" data-id="${ele.id}">
            <div class="details" style="display: none;">
              <p><strong>City:</strong> ${ele.address.city}</p>
              <p><strong>Company:</strong> ${ele.company.name}</p>
            </div>
          </div>
        `).join("");

        usersContainer.innerHTML = result;

        
        const buttons = document.querySelectorAll(".show-details");
        buttons.forEach(btn => {
          btn.addEventListener("click", function () {
            const details = this.nextElementSibling;
            details.style.display =
              details.style.display === "none" ? "block" : "none";
          });
        });
      });
    }

    getUsers();