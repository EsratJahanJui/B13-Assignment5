const loadIssues = () => {
  // fetch return a promise of response
  fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
    .then((res) => res.json())
    // then give promise of json data
    .then((json) => displayIssues(json.data));
};

const displayIssues = (issues) => {
  const container = document.getElementById("all-card-section");
  container.innerHTML = "";
  issues.forEach((issue) => {
    const card = document.createElement("div");

    card.innerHTML = `
   <div class="issue-card px-4 border-t-3 border-emerald-500 gap-3">
          <div class="priority-section flex justify-between py-4">
            <img src="./assets/Open-Status.png" alt="" />
            <span
              class="px-4 py-1 rounded-full bg-red-100 text-red-500 text-xs font-medium"
            >
              ${issue.priority}
            </span>
          </div>
          <div class="title-des space-y-2">
            <h3 class="card-title font-bold">
            ${issue.title}</h3>
            <div class="card-des text-gray-400">${issue.description}</div>
          </div>
          <div class="card-label py-3 flex gap-4">
            <span
              class="px-4 py-1 rounded-full border bg-red-100 text-red-500 text-sm font-medium"
            >
               ${issue.labels}
            </span>
           
          </div>
          <hr class="text-gray-300" />
          <div class="date-author py-4">
            <p>${issue.author}</p>
            <span>${issue.createdAt}</</span>
          </div>
        </div>


  
  `;
    container.append(card);
  });
};
loadIssues();
