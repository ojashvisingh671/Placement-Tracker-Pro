// =========================
// Placement Tracker Pro
// Part 1
// =========================

let database = JSON.parse(localStorage.getItem("placementTracker")) || {
    user: null,
    problems: [],
    projects: [],
    goals: [],
    interviews: [],
    applications: [],
    activities: [],
    achievements: [],
    streak: 0
};

// =========================
// Save Database
// =========================

function saveData() {
    localStorage.setItem(
        "placementTracker",
        JSON.stringify(database)
    );
}

// =========================
// Generate Student ID
// =========================

function generateStudentId() {

    return "PTR" + Date.now();

}

// =========================
// Create Profile
// =========================

const loginBtn = document.getElementById("loginBtn");

if(loginBtn){

loginBtn.addEventListener("click", () => {

    const name =
    document.getElementById("name").value;

    const college =
    document.getElementById("college").value;

    const email =
    document.getElementById("email").value;

    const branch =
    document.getElementById("branch").value;

    const goalRole =
    document.getElementById("goalRole").value;

    const packageGoal =
    document.getElementById("packageGoal").value;

    const github =
    document.getElementById("github").value;

    const linkedin =
    document.getElementById("linkedin").value;

    if(!name || !college || !email){

        alert("Please fill all required fields");

        return;
    }

    database.user = {

        id: generateStudentId(),

        name,
        college,
        email,
        branch,
        goalRole,
        packageGoal,
        github,
        linkedin,

        joinDate:
        new Date().toLocaleDateString()

    };

    database.activities.push({

        action:
        "Created Placement Tracker Profile",

        date:
        new Date().toLocaleString()

    });

    saveData();

    loadUser();

});

}

// =========================
// Load User
// =========================

function loadUser(){

    if(database.user){

        document.getElementById("loginPage")
        .classList.add("hidden");

        document.getElementById("app")
        .classList.remove("hidden");

        document.getElementById("profileName")
        .textContent =
        database.user.name;

        document.getElementById("profileId")
        .textContent =
        "ID : " + database.user.id;

        document.getElementById("profileCollege")
        .textContent =
        database.user.college;

        document.getElementById("profileGoal")
        .textContent =
        "Goal : " + database.user.goalRole;

        document.getElementById("profilePackage")
        .textContent =
        "Target Package : "
        + database.user.packageGoal
        + " LPA";

        document.getElementById("githubLink")
        .href =
        database.user.github || "#";

        document.getElementById("linkedinLink")
        .href =
        database.user.linkedin || "#";

    }

}

// =========================
// Sidebar Navigation
// =========================

const menuItems =
document.querySelectorAll(".sidebar li");

const sections =
document.querySelectorAll(".section");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        const target =
        item.dataset.section;

        sections.forEach(sec => {

            sec.classList.remove("active");

        });

        document
        .getElementById(target)
        .classList.add("active");

    });

});

// =========================
// Theme Switch
// =========================

const themeBtn =
document.getElementById("themeToggle");

if(themeBtn){

themeBtn.addEventListener("click", () => {

    document.body
    .classList.toggle("light-theme");

});

}

// =========================
// Dashboard Counters
// =========================

function updateDashboard(){

    document.getElementById(
        "problemCount"
    ).textContent =
    database.problems.length;

    document.getElementById(
        "projectCount"
    ).textContent =
    database.projects.length;

    document.getElementById(
        "goalCount"
    ).textContent =
    database.goals.length;

    document.getElementById(
        "streakCount"
    ).textContent =
    database.streak;

}

// =========================
// Placement Readiness
// =========================

function calculateReadiness(){

    let score = 0;

    score +=
    database.problems.length * 2;

    score +=
    database.projects.length * 5;

    score +=
    database.streak;

    if(score > 100){
        score = 100;
    }

    document.getElementById(
        "readinessBar"
    ).style.width =
    score + "%";

    let status = "Beginner";

    if(score >= 30){
        status = "Intermediate";
    }

    if(score >= 60){
        status = "Placement Ready";
    }

    if(score >= 85){
        status = "Interview Ready";
    }

    document.getElementById(
        "readinessText"
    ).textContent =
    status + " (" + score + "%)";

}

// =========================
// Export Data
// =========================

const exportBtn =
document.getElementById("exportData");

if(exportBtn){

exportBtn.addEventListener("click", () => {

    const data =
    JSON.stringify(
        database,
        null,
        2
    );

    const blob =
    new Blob([data], {
        type:
        "application/json"
    });

    const link =
    document.createElement("a");

    link.href =
    URL.createObjectURL(blob);

    link.download =
    "placement_tracker_backup.json";

    link.click();

});

}

// =========================
// Reset Data
// =========================

const resetBtn =
document.getElementById("resetData");

if(resetBtn){

resetBtn.addEventListener("click", () => {

    let confirmReset =
    confirm(
    "Delete all data?"
    );

    if(confirmReset){

        localStorage.removeItem(
        "placementTracker"
        );

        location.reload();

    }

});

}

// =========================
// Activity Renderer
// =========================

function renderActivities(){

    const activityList =
    document.getElementById(
    "activityList"
    );

    if(!activityList) return;

    activityList.innerHTML = "";

    database.activities
    .slice()
    .reverse()
    .forEach(activity => {

        const li =
        document.createElement("li");

        li.innerHTML =

        `<strong>${activity.action}</strong>
        <br>
        ${activity.date}`;

        activityList.appendChild(li);

    });

}

// =========================
// Initial Load
// =========================

loadUser();

updateDashboard();

calculateReadiness();

renderActivities();
// ==========================
// DSA TRACKER
// ==========================

const addProblemBtn =
document.getElementById("addProblemBtn");

if(addProblemBtn){

addProblemBtn.addEventListener("click", () => {

    const name =
    document.getElementById("problemName").value;

    const difficulty =
    document.getElementById("difficulty").value;

    const topic =
    document.getElementById("topic").value;

    if(!name){
        alert("Enter Problem Name");
        return;
    }

    database.problems.push({

        id: Date.now(),

        name,
        difficulty,
        topic,

        date:
        new Date().toLocaleDateString()

    });

    database.activities.push({

        action:
        "Solved DSA Problem: " + name,

        date:
        new Date().toLocaleString()

    });

    updateStreak();

    saveData();

    renderProblems();

    updateDashboard();

    calculateReadiness();

    checkAchievements();

});

}

function renderProblems(){

    const list =
    document.getElementById("problemList");

    if(!list) return;

    list.innerHTML = "";

    database.problems.forEach(problem => {

        const li =
        document.createElement("li");

        li.innerHTML = `

        <strong>${problem.name}</strong>

        <br>

        ${problem.difficulty}
        |
        ${problem.topic}

        <br>

        ${problem.date}

        <button
        onclick="deleteProblem(${problem.id})">

        Delete

        </button>

        `;

        list.appendChild(li);

    });

}

function deleteProblem(id){

    database.problems =
    database.problems.filter(

        item => item.id !== id

    );

    saveData();

    renderProblems();

    updateDashboard();

    calculateReadiness();

}

// ==========================
// PROJECT TRACKER
// ==========================

const addProjectBtn =
document.getElementById("addProjectBtn");

if(addProjectBtn){

addProjectBtn.addEventListener("click", () => {

    const name =
    document.getElementById("projectName").value;

    const tech =
    document.getElementById("projectTech").value;

    const github =
    document.getElementById("projectGithub").value;

    if(!name){

        alert("Enter Project");

        return;

    }

    database.projects.push({

        id: Date.now(),

        name,

        tech,

        github,

        date:
        new Date().toLocaleDateString()

    });

    database.activities.push({

        action:
        "Added Project: " + name,

        date:
        new Date().toLocaleString()

    });

    saveData();

    renderProjects();

    updateDashboard();

    calculateReadiness();

    checkAchievements();

});

}

function renderProjects(){

    const list =
    document.getElementById("projectList");

    if(!list) return;

    list.innerHTML = "";

    database.projects.forEach(project => {

        const li =
        document.createElement("li");

        li.innerHTML = `

        <strong>${project.name}</strong>

        <br>

        ${project.tech}

        <br>

        <a href="${project.github}"
        target="_blank">

        GitHub

        </a>

        <br>

        ${project.date}

        <button
        onclick="deleteProject(${project.id})">

        Delete

        </button>

        `;

        list.appendChild(li);

    });

}

function deleteProject(id){

    database.projects =
    database.projects.filter(

        item => item.id !== id

    );

    saveData();

    renderProjects();

    updateDashboard();

    calculateReadiness();

}

// ==========================
// GOALS TRACKER
// ==========================

const addGoalBtn =
document.getElementById("addGoalBtn");

if(addGoalBtn){

addGoalBtn.addEventListener("click", () => {

    const goal =
    document.getElementById("goalName").value;

    const deadline =
    document.getElementById("goalDate").value;

    if(!goal){

        alert("Enter Goal");

        return;

    }

    database.goals.push({

        id: Date.now(),

        goal,

        deadline

    });

    database.activities.push({

        action:
        "Added Goal: " + goal,

        date:
        new Date().toLocaleString()

    });

    saveData();

    renderGoals();

    updateDashboard();

});

}

function renderGoals(){

    const list =
    document.getElementById("goalList");

    if(!list) return;

    list.innerHTML = "";

    database.goals.forEach(goal => {

        const li =
        document.createElement("li");

        li.innerHTML = `

        <strong>${goal.goal}</strong>

        <br>

        Deadline:
        ${goal.deadline}

        <button
        onclick="deleteGoal(${goal.id})">

        Delete

        </button>

        `;

        list.appendChild(li);

    });

}

function deleteGoal(id){

    database.goals =
    database.goals.filter(

        item => item.id !== id

    );

    saveData();

    renderGoals();

    updateDashboard();

}

// ==========================
// DAILY STREAK SYSTEM
// ==========================

function updateStreak(){

    let today =
    new Date().toDateString();

    let lastVisit =
    localStorage.getItem("lastVisit");

    if(lastVisit !== today){

        database.streak++;

        localStorage.setItem(
        "lastVisit",
        today
        );

    }

}

// ==========================
// ACHIEVEMENT SYSTEM
// ==========================

function unlockAchievement(name){

    if(
    !database.achievements.includes(name)
    ){

        database.achievements.push(name);

        database.activities.push({

            action:
            "Achievement Unlocked: " + name,

            date:
            new Date().toLocaleString()

        });

        alert(
        "🏆 Achievement Unlocked!\n\n"
        + name
        );

    }

}

function checkAchievements(){

    if(
    database.problems.length >= 1
    ){

        unlockAchievement(
        "First Problem Solved"
        );

    }

    if(
    database.problems.length >= 10
    ){

        unlockAchievement(
        "10 Problems Completed"
        );

    }

    if(
    database.problems.length >= 50
    ){

        unlockAchievement(
        "50 Problems Completed"
        );

    }

    if(
    database.projects.length >= 1
    ){

        unlockAchievement(
        "First Project Added"
        );

    }

    if(
    database.projects.length >= 5
    ){

        unlockAchievement(
        "Project Builder"
        );

    }

    if(
    database.streak >= 7
    ){

        unlockAchievement(
        "7 Day Streak"
        );

    }

    renderAchievements();

    saveData();

}

function renderAchievements(){

    const container =
    document.getElementById(
    "achievementContainer"
    );

    if(!container) return;

    container.innerHTML = "";

    database.achievements.forEach(item => {

        const div =
        document.createElement("div");

        div.className =
        "achievement";

        div.innerHTML =
        "🏆 " + item;

        container.appendChild(div);

    });

}

// ==========================
// INITIAL RENDER
// ==========================

renderProblems();

renderProjects();

renderGoals();

renderAchievements();

checkAchievements();

renderActivities();
// =============================
// INTERVIEW TRACKER
// =============================

const addInterviewBtn =
document.getElementById(
"addInterviewBtn"
);

if(addInterviewBtn){

addInterviewBtn.addEventListener(
"click",
() => {

const company =
document.getElementById(
"companyName"
).value;

const round =
document.getElementById(
"interviewRound"
).value;

const status =
document.getElementById(
"interviewStatus"
).value;

if(!company) return;

database.interviews.push({

id: Date.now(),

company,
round,
status,

date:
new Date().toLocaleDateString()

});

database.activities.push({

action:
`Interview Added: ${company}`,

date:
new Date().toLocaleString()

});

saveData();

renderInterviews();

renderActivities();

});

}

function renderInterviews(){

const list =
document.getElementById(
"interviewList"
);

if(!list) return;

list.innerHTML = "";

database.interviews.forEach(item=>{

const li =
document.createElement("li");

li.innerHTML = `

<strong>${item.company}</strong>

<br>

Round:
${item.round}

<br>

Status:
${item.status}

<br>

${item.date}

`;

list.appendChild(li);

});

}

// =============================
// JOB APPLICATION TRACKER
// =============================

const addApplicationBtn =
document.getElementById(
"addApplicationBtn"
);

if(addApplicationBtn){

addApplicationBtn.addEventListener(
"click",
() => {

const company =
document.getElementById(
"jobCompany"
).value;

const role =
document.getElementById(
"jobRole"
).value;

if(!company) return;

database.applications.push({

id: Date.now(),

company,
role,

status:"Applied",

date:
new Date().toLocaleDateString()

});

database.activities.push({

action:
`Applied at ${company}`,

date:
new Date().toLocaleString()

});

saveData();

renderApplications();

renderActivities();

});

}

function renderApplications(){

const list =
document.getElementById(
"applicationList"
);

if(!list) return;

list.innerHTML = "";

database.applications.forEach(app=>{

const li =
document.createElement("li");

li.innerHTML = `

<strong>${app.company}</strong>

<br>

Role:
${app.role}

<br>

Status:
${app.status}

<br>

${app.date}

`;

list.appendChild(li);

});

}

// =============================
// IMPORT DATA
// =============================

const importBtn =
document.getElementById(
"importData"
);

if(importBtn){

importBtn.addEventListener(
"click",
() => {

const input =
document.createElement("input");

input.type = "file";

input.accept =
"application/json";

input.onchange = e => {

const file =
e.target.files[0];

const reader =
new FileReader();

reader.onload =
function(event){

database =
JSON.parse(
event.target.result
);

saveData();

location.reload();

};

reader.readAsText(file);

};

input.click();

});

}

// =============================
// PROFILE EDIT
// =============================

function editProfile(){

let newGoal =
prompt(
"Update Goal",
database.user.goalRole
);

if(newGoal){

database.user.goalRole =
newGoal;

saveData();

loadUser();

}

}

// =============================
// DAILY REMINDER
// =============================

function checkReminder(){

let today =
new Date().toDateString();

let lastVisit =
localStorage.getItem(
"lastVisit"
);

if(lastVisit !== today){

setTimeout(()=>{

alert(
"🔥 Solve a DSA problem today!"
);

},3000);

}

}

checkReminder();

// =============================
// CALENDAR HEATMAP
// =============================

function createHeatmap(){

const records =
database.activities.length;

console.log(
"Heatmap Data:",
records
);

}

// Placeholder

createHeatmap();

// =============================
// ADVANCED READINESS SCORE
// =============================

function advancedReadiness(){

let score = 0;

score +=
database.problems.length * 1.5;

score +=
database.projects.length * 8;

score +=
database.interviews.length * 5;

score +=
database.streak;

if(score > 100)
score = 100;

return Math.round(score);

}

// =============================
// MONTHLY REPORT
// =============================

function generateReport(){

const report = {

name:
database.user?.name,

problems:
database.problems.length,

projects:
database.projects.length,

goals:
database.goals.length,

interviews:
database.interviews.length,

applications:
database.applications.length,

achievements:
database.achievements.length,

readiness:
advancedReadiness()

};

console.log(report);

return report;

}

// =============================
// SEARCH PROBLEMS
// =============================

function searchProblems(keyword){

return database.problems.filter(

problem =>

problem.name
.toLowerCase()
.includes(
keyword.toLowerCase()
)

);

}

// =============================
// SEARCH PROJECTS
// =============================

function searchProjects(keyword){

return database.projects.filter(

project =>

project.name
.toLowerCase()
.includes(
keyword.toLowerCase()
)

);

}

// =============================
// INITIAL LOAD
// =============================

renderInterviews();

renderApplications();

generateReport();