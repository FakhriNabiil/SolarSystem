export const planetsData = [
    { 
        name: "Mercury", 
        radius: 0.3, 
        distance: 4, 
        speed: 0.04, 
        texture: "/textures/mercury.jpg", 
        atmosphere: false,
        info: "Planet terkecil, sangat dekat dengan Matahari." 
    },
    { 
        name: "Venus",
        radius: 0.5, 
        distance: 6, 
        speed: 0.015, 
        texture: "/textures/venus.jpg",
        atmosphere: true,
        info: "Planet terpanas di tata surya." 
    },
    { 
        name: "Earth",   
        radius: 0.5, 
        distance: 9, 
        speed: 0.01, 
        texture: "/textures/earth.jpg", 
        atmosphere: true,
        info: "Satu-satunya planet dengan kehidupan yang diketahui." 
    },
    { 
        name: "Mars",    
        radius: 0.4, 
        distance: 12, 
        speed: 0.008, 
        texture: "/textures/mars.jpg", 
        atmosphere: false,
        info: "Planet Merah, punya gunung tertinggi di tata surya." 
    },
    { 
        name: "Jupiter", 
        radius: 1.2, 
        distance: 17, 
        speed: 0.004, 
        texture: "/textures/jupiter.jpg", 
        atmosphere: false,
        info: "Planet terbesar di tata surya." 
    },
    { 
        name: "Saturn",  
        radius: 1.0, 
        distance: 23, 
        speed: 0.003, 
        texture: "/textures/saturn.jpg", 
        atmosphere: false,
        info: "Terkenal dengan cincinnya yang indah." 
    },
    { 
        name: "Uranus",  
        radius: 0.7, 
        distance: 29, 
        speed: 0.002, 
        texture: "/textures/uranus.jpg", 
        atmosphere: false,
        info: "Berotasi miring hampir 98 derajat." 
    },
    { 
        name: "Neptune", 
        radius: 0.65, 
        distance: 35, 
        speed: 0.001, 
        texture: "/textures/neptune.jpg", 
        atmosphere: false,
        info: "Planet terjauh, anginnya paling kencang."
    }
];

export const atmosphereData = [
    {
        name: "Venus Atmosphere",
        radius: 0.55,
        texture: "/textures/venus_atmosphere.png",
        color: "#FF4500",
        opacity: 0.5
    },
    {
        name: "Earth Atmosphere",
        radius: 0.55,
        texture: "/textures/earth_atmosphere.png",
        color: "#87CEEB",
        opacity: 0.5
    }
];