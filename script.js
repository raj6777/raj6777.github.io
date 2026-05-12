document.addEventListener('DOMContentLoaded', () => {

    // Experience Data Array
    const experiences = [
        {
            role: "Android/Flutter Developer (Full-time)",
            company: "Albiorix Technology Pvt. Ltd.",
            date: "Jan 2024 - Dec 2025",
            details: [
                "Engineered an event management platform featuring real-time interactive maps and advanced filtering capabilities.",
                "Developed an intelligent pet care application with comprehensive tracking modules and automated reminder systems.",
                "Implemented MVVM architecture and BLoC pattern to ensure scalable, maintainable code."
            ]
        },
        {
            role: "Android Developer (Full-time)",
            company: "PayOK Fintech Ecosystem Pvt Ltd",
            date: "Jan 2023 - Jan 2024",
            details: [
                "Architected and deployed OSM ERP Lite for One Stop Mart operations in Myanmar.",
                "Enhanced inventory management modules and reporting functionalities.",
                "Collaborated with cross-functional teams to deliver robust ERP solutions meeting regional compliance."
            ]
        },
        {
            role: "Android Developer (Full-time)",
            company: "SoluLab",
            date: "Dec 2021 - Nov 2022",
            details: [
                "Developed a dual-module cryptocurrency trading application using Kotlin.",
                "Implemented parent-controlled permission systems and transaction approval mechanisms.",
                "Integrated Firebase authentication and real-time database to manage secure user segmentation."
            ]
        }
    ];

    // Projects Data Array
    const projects = [
        {
            name: "UYR Doctors",
            role: "Healthcare Appointment Platform",
            date: "Mar 2025 - Sep 2025",
            image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=800&auto=format&fit=crop", // Stethoscope/Medical
            details: [
                "Developed a comprehensive healthcare appointment application with dual-interface architecture.",
                "Integrated What3Words (W3W) mapping system for precise location identification.",
                "Implemented secure payment gateway integration with Stripe and PayPal."
            ]
        },
        {
            name: "Mesh",
            role: "Event Management Platform",
            date: "Jun 2024 - Feb 2025",
            image: "https://loremflickr.com/800/600/event,concert/all",
            details: [
                "Designed and developed a comprehensive event management platform with dynamic event discovery.",
                "Integrated real-time interactive maps using Google Maps API.",
                "Implemented responsive UI components and state management using Provider/BLoC."
            ]
        },
        {
            name: "Daisy",
            role: "Intelligent Pet Care Platform",
            date: "Jan 2024 - May 2024",
            image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=800&auto=format&fit=crop", // Dogs running
            details: [
                "Built a comprehensive pet management application enabling owners to track pet profiles and medical records.",
                "Developed automated reminder and notification systems.",
                "Designed intuitive user interfaces with focus on accessibility."
            ]
        },
        {
            name: "OSM ERP Lite",
            role: "Enterprise Resource Planning System",
            date: "Jan 2023 - Jan 2024",
            image: "https://loremflickr.com/800/600/dashboard,business/all",
            details: [
                "Architected a tailored ERP solution for One Stop Mart Myanmar.",
                "Implemented real-time synchronization features for multi-location retail operations.",
                "Enhanced user satisfaction through intuitive dashboard design."
            ]
        },
        {
            name: "Crypto Kiddies",
            role: "Secure Cryptocurrency Trading Platform",
            date: "Dec 2021 - Nov 2022",
            image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=800&auto=format&fit=crop",
            details: [
                "Developed a dual-module cryptocurrency trading application.",
                "Engineered parent-controlled permission and approval systems for minor accounts.",
                "Integrated Firebase authentication, Firestore database, and REST APIs."
            ]
        }
    ];

    // Inject Experiences
    const expContainer = document.getElementById('experience-container');
    let expHTML = '';

    experiences.forEach((exp, index) => {
        let detailsHtml = exp.details.map(detail => `<p class="card-detail">${detail}</p>`).join('');
        const cardClass = index > 0 ? "card glass-card flex-1" : "card glass-card";

        const cardHTML = `
            <div class="${cardClass}">
                <div class="card-header">
                    <h4 class="card-title">${exp.company}</h4>
                    <span class="card-date">${exp.date}</span>
                </div>
                <p class="card-role">${exp.role}</p>
                ${detailsHtml}
            </div>
        `;

        // If it's the second item (PayOK), open a flex row container
        if (index === 1) {
            expHTML += `<div class="experience-row">`;
        }

        expHTML += cardHTML;

        // If it's the last item (SoluLab), close the flex row container
        if (index === 2) {
            expHTML += `</div>`;
        }
    });

    expContainer.insertAdjacentHTML('beforeend', expHTML);

    // Inject Projects
    const projContainer = document.getElementById('projects-container');
    projects.forEach(proj => {
        let detailsHtml = proj.details.map(detail => `<p class="card-detail">${detail}</p>`).join('');
        const html = `
            <div class="project-card glass-card">
                <div class="project-content">
                    <div class="card-header">
                        <h4 class="card-title">${proj.name}</h4>
                        <span class="card-date">${proj.date}</span>
                    </div>
                    <p class="card-role">${proj.role}</p>
                    ${detailsHtml}
                </div>
                <div class="project-image">
                    <img src="${proj.image}" alt="${proj.name}">
                </div>
            </div>
        `;
        projContainer.insertAdjacentHTML('beforeend', html);
    });

});
