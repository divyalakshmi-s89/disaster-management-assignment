/* ==========================================
   DISASTER INFORMATION
========================================== */

const disasters = {

    flood: {

        title: "Flood",

        image: "images/images2.jpg",

        icon: "fa-water",

        description:
            "A flood occurs when water overflows and covers land that is normally dry. Floods can be caused by heavy rainfall, overflowing rivers, storms, dam failures and poor drainage.",

        importantPoints: [
            "Floods can occur suddenly or develop slowly over several days.",
            "Heavy rainfall and overflowing rivers are common causes of floods.",
            "Flood water may contain harmful waste and dangerous objects.",
            "Electricity and electrical equipment can become extremely dangerous during floods.",
            "Moving to higher ground early can greatly reduce the risk of injury."
        ],

        guidelines: [
            "Move to higher ground when a flood warning is issued.",
            "Keep an emergency kit containing food, water, medicines and a flashlight.",
            "Turn off electricity and gas if it is safe to do so.",
            "Follow instructions given by local authorities.",
            "Avoid walking or driving through moving flood water."
        ],

        dos: [
            "Keep emergency documents and medicines in a waterproof bag.",
            "Listen to official weather and emergency alerts.",
            "Help children, elderly people and people who need assistance.",
            "Stay in a safe elevated location.",
            "Use clean drinking water."
        ],

        donts: [
            "Do not walk through fast-moving flood water.",
            "Do not drive through flooded roads.",
            "Do not touch electrical equipment when standing in water.",
            "Do not drink untreated flood water.",
            "Do not ignore evacuation instructions."
        ]
    },


    tsunami: {

        title: "Tsunami",

        image: "images/images1.jpg",

        icon: "fa-water",

        description:
            "A tsunami is a series of large ocean waves mainly caused by underwater earthquakes, volcanic eruptions or landslides. Tsunamis can travel rapidly across oceans and cause severe coastal flooding.",

        importantPoints: [
            "Tsunamis are usually caused by large underwater earthquakes.",
            "A tsunami can consist of several waves.",
            "The first tsunami wave may not be the largest.",
            "Coastal areas are at the greatest risk of tsunami flooding.",
            "Moving inland or to higher ground is an important safety measure."
        ],

        guidelines: [
            "Move immediately to higher ground after a strong coastal earthquake.",
            "Follow tsunami warnings from authorities.",
            "Stay away from beaches and coastal areas.",
            "Keep an emergency kit ready.",
            "Do not return to coastal areas until authorities give permission."
        ],

        dos: [
            "Move quickly to higher ground.",
            "Follow official evacuation routes.",
            "Help children and elderly people evacuate.",
            "Carry essential medicines and documents.",
            "Stay informed through official alerts."
        ],

        donts: [
            "Do not go to the beach to watch tsunami waves.",
            "Do not wait for a warning if you notice unusual sea behavior.",
            "Do not return after the first wave.",
            "Do not ignore evacuation orders.",
            "Do not use unsafe roads during evacuation."
        ]
    },


    earthquake: {

        title: "Earthquake",

        image: "images/images3.jpg",

        icon: "fa-house-crack",

        description:
            "An earthquake is the sudden shaking of the Earth's surface caused by movement of rocks along faults beneath the Earth's crust. Strong earthquakes can damage buildings, roads and infrastructure.",

        importantPoints: [
            "Earthquakes can happen without warning.",
            "Buildings and falling objects can cause serious injuries.",
            "Aftershocks may occur after the main earthquake.",
            "Damaged buildings may collapse later.",
            "The Drop, Cover and Hold technique can reduce injuries."
        ],

        guidelines: [
            "Drop to the ground, take cover and hold on.",
            "Stay away from windows and heavy objects.",
            "If outdoors, move away from buildings and power lines.",
            "If driving, stop in a safe location.",
            "After the earthquake, follow official instructions."
        ],

        dos: [
            "Protect your head and neck.",
            "Stay under a strong table if available.",
            "Use stairs instead of elevators after the earthquake.",
            "Check for injuries and help others.",
            "Keep an emergency kit ready."
        ],

        donts: [
            "Do not run outside during strong shaking.",
            "Do not stand near windows.",
            "Do not use elevators.",
            "Do not enter damaged buildings.",
            "Do not touch fallen electrical wires."
        ]
    },


    fire: {

        title: "Fire",

        image: "images/images4.jpg",

        icon: "fa-fire",

        description:
            "A fire is an uncontrolled burning process that can spread rapidly and cause injuries, loss of property and environmental damage. Fires can be caused by electrical faults, cooking accidents, chemicals and other sources.",

        importantPoints: [
            "Fire can spread rapidly through buildings and dry materials.",
            "Smoke inhalation can be extremely dangerous.",
            "Electrical equipment can cause fires when damaged or overloaded.",
            "A fire extinguisher can help control a small fire if used correctly.",
            "Early evacuation is one of the safest responses to a serious fire."
        ],

        guidelines: [
            "Raise the alarm immediately when a fire is detected.",
            "Leave the building using the nearest safe exit.",
            "Stay low if there is heavy smoke.",
            "Call the fire and emergency services.",
            "Never return to a burning building."
        ],

        dos: [
            "Know the emergency exits.",
            "Keep fire extinguishers accessible.",
            "Stop, drop and roll if your clothes catch fire.",
            "Close doors behind you when evacuating if safe.",
            "Help people who need assistance."
        ],

        donts: [
            "Do not use elevators during a fire.",
            "Do not hide inside a room without an escape plan.",
            "Do not go back for personal belongings.",
            "Do not throw water on an electrical fire.",
            "Do not panic or block emergency exits."
        ]
    },


    cyclone: {

        title: "Cyclone",

        image: "images/images5.jpg",

        icon: "fa-wind",

        description:
            "A cyclone is a powerful rotating storm system that forms over warm ocean waters. It can bring strong winds, heavy rainfall, storm surges and flooding to coastal regions.",

        importantPoints: [
            "Cyclones develop over warm ocean waters.",
            "Strong winds can damage buildings and infrastructure.",
            "Heavy rainfall can cause flooding and landslides.",
            "Coastal areas may experience dangerous storm surges.",
            "Early evacuation can save lives."
        ],

        guidelines: [
            "Monitor official cyclone warnings.",
            "Secure loose objects around your home.",
            "Store sufficient food and drinking water.",
            "Keep emergency lights and batteries ready.",
            "Evacuate to a designated shelter when instructed."
        ],

        dos: [
            "Stay indoors in a strong building.",
            "Keep emergency supplies ready.",
            "Charge mobile phones before the cyclone.",
            "Keep important documents protected.",
            "Follow government evacuation instructions."
        ],

        donts: [
            "Do not go outside during strong winds.",
            "Do not stay near windows.",
            "Do not touch fallen electrical wires.",
            "Do not travel unnecessarily.",
            "Do not ignore official warnings."
        ]
    },


    landslide: {

        title: "Landslide",

        image: "images/images6.jpg",

        icon: "fa-mountain",

        description:
            "A landslide is the movement of rock, soil or debris down a slope. Heavy rainfall, earthquakes, erosion and human activities can increase the risk of landslides.",

        importantPoints: [
            "Heavy rainfall can increase landslide risk.",
            "Steep slopes are more vulnerable to landslides.",
            "Landslides can block roads and rivers.",
            "Cracks in the ground may indicate unstable land.",
            "Moving away from the danger zone is important when warning signs appear."
        ],

        guidelines: [
            "Stay alert during heavy rainfall in hilly areas.",
            "Move away from slopes when landslide warnings are issued.",
            "Avoid roads affected by landslides.",
            "Listen to local authorities.",
            "Report cracks or unusual ground movement."
        ],

        dos: [
            "Move to a safe and stable area.",
            "Stay informed about weather conditions.",
            "Keep emergency supplies ready.",
            "Help vulnerable people evacuate.",
            "Follow evacuation instructions."
        ],

        donts: [
            "Do not stay below unstable slopes.",
            "Do not cross landslide debris.",
            "Do not approach a fresh landslide.",
            "Do not ignore unusual ground movement.",
            "Do not return until authorities declare the area safe."
        ]
    }

};


/* ==========================================
   SHOW DISASTER DETAILS
========================================== */

function showDisaster(disasterName) {

    const disaster = disasters[disasterName];

    if (!disaster) {
        return;
    }


    // Hide home page

    document.getElementById("homePage").style.display = "none";


    // Show detail page

    document.getElementById("detailPage").style.display = "block";


    // Change title

    document.getElementById("disasterTitle").textContent =
        disaster.title;


    // Change image

    document.getElementById("disasterImage").src =
        disaster.image;

    document.getElementById("disasterImage").alt =
        disaster.title;


    // Change icon

    const icon =
        document.getElementById("disasterIcon");

    icon.className =
        "fa-solid " + disaster.icon;


    // Description

    document.getElementById("description").textContent =
        disaster.description;


    // Important points

    const points =
        document.getElementById("importantPoints");

    points.innerHTML = "";

    for (let i = 0; i < disaster.importantPoints.length; i++) {

        const li = document.createElement("li");

        li.textContent =
            disaster.importantPoints[i];

        points.appendChild(li);
    }


    // Guidelines

    const guidelines =
        document.getElementById("guidelines");

    guidelines.innerHTML = "";

    for (let i = 0; i < disaster.guidelines.length; i++) {

        const li = document.createElement("li");

        li.textContent =
            disaster.guidelines[i];

        guidelines.appendChild(li);
    }


    // Dos

    const dos =
        document.getElementById("dos");

    dos.innerHTML = "";

    for (let i = 0; i < disaster.dos.length; i++) {

        const li = document.createElement("li");

        li.textContent =
            disaster.dos[i];

        dos.appendChild(li);
    }


    // Don'ts

    const donts =
        document.getElementById("donts");

    donts.innerHTML = "";

    for (let i = 0; i < disaster.donts.length; i++) {

        const li = document.createElement("li");

        li.textContent =
            disaster.donts[i];

        donts.appendChild(li);
    }


    // Scroll to top

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ==========================================
   RETURN TO HOME
========================================== */

function goHome() {

    document.getElementById("detailPage").style.display =
        "none";

    document.getElementById("homePage").style.display =
        "flex";


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}